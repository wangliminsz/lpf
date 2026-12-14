"""Fetch and normalise news candidates from configured sources.

Sources are loaded from the Payload CMS (`news-sources`). When the CMS has no
enabled sources (or is unreachable) the built-in defaults in `sources.py` are
used so a run never silently produces an empty brief.
"""

from __future__ import annotations

import html
import logging
import os
import re
from calendar import timegm
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict, dataclass
from datetime import datetime, timedelta, timezone

import feedparser
import requests

from .cms import load_sources
from .sources import CATEGORIES, FEEDS, Category, bing_rss, google_rss

logger = logging.getLogger(__name__)

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0 Safari/537.36"
)
TAG_RE = re.compile(r"<[^>]+>")
SPACE_RE = re.compile(r"\s+")

NOISE = (
    "ETF",
    "涨超",
    "涨停",
    "收评",
    "早盘",
    "午盘",
    "龙虎榜",
    "净值",
    "盘中异动",
    "行情播报",
    "基金份额发售",
    "早报",
    "晨报",
    "基金会",
    "基金會",
    "奖学金",
    "公益基金",
    "开源",
    "下载量",
)


@dataclass
class Candidate:
    id: int
    category: str
    title: str
    url: str
    source: str
    published: str

    def for_prompt(self) -> dict:
        return {
            "id": self.id,
            "category": self.category,
            "title": self.title,
            "source": self.source,
        }


@dataclass
class SourceSpec:
    name: str
    kind: str
    url: str
    query: str
    keywords: list[str]
    categories: list[str]

    def feed_urls(self) -> list[str]:
        if self.kind == "google":
            return [google_rss(self.query)] if self.query else []
        if self.kind == "bing":
            return [bing_rss(self.query)] if self.query else []
        return [self.url] if self.url else []


def _clean(text: str) -> str:
    text = html.unescape(TAG_RE.sub(" ", text or ""))
    text = text.replace("\u200b", "").replace("\ufeff", "")
    return SPACE_RE.sub(" ", text).strip()


def _entry_time(entry) -> datetime | None:
    for key in ("published_parsed", "updated_parsed"):
        value = getattr(entry, key, None)
        if value:
            return datetime.fromtimestamp(timegm(value), tz=timezone.utc)
    return None


def _load_feed(url: str) -> list:
    try:
        response = requests.get(
            url,
            timeout=20,
            headers={
                "User-Agent": USER_AGENT,
                "Accept": "application/rss+xml, application/xml, text/xml, */*",
            },
        )
        response.raise_for_status()
        parsed = feedparser.parse(response.content)
        if not parsed.entries:
            logger.warning("feed returned 0 entries url=%s", url)
        return parsed.entries
    except Exception as exc:
        logger.warning("feed failed url=%s err=%s", url, exc)
        return []


def _matches(text: str, keywords: list[str] | None) -> bool:
    if not keywords:
        return True
    return any(keyword in text for keyword in keywords)


def _default_specs() -> list[SourceSpec]:
    specs = [
        SourceSpec(
            name=feed.name,
            kind="rss",
            url=feed.url,
            query="",
            keywords=feed.keywords or [],
            categories=[],
        )
        for feed in FEEDS
    ]
    kind = os.getenv("AGGREGATOR", "none").lower()
    if kind in {"google", "bing"}:
        for category in CATEGORIES:
            for query in category.queries[:1]:
                specs.append(
                    SourceSpec(
                        name=f"聚合 · {category.name}",
                        kind=kind,
                        url="",
                        query=query,
                        keywords=[],
                        categories=[category.key],
                    )
                )
    return specs


def resolve_specs() -> list[SourceSpec]:
    specs = load_sources()
    if specs:
        logger.info("using %d sources from CMS", len(specs))
        return specs
    logger.info("no CMS sources; using %d built-in sources", len(_default_specs()))
    return _default_specs()


def _rows_from_source(spec: SourceSpec, cutoff: datetime) -> list[dict]:
    rows: list[dict] = []
    for url in spec.feed_urls():
        for entry in _load_feed(url)[:120]:
            when = _entry_time(entry)
            if when is None or when < cutoff:
                continue
            title = _clean(entry.get("title", ""))
            summary = _clean(entry.get("summary", ""))
            if not _matches(f"{title} {summary}", spec.keywords):
                continue
            if any(word in title for word in NOISE):
                continue
            rows.append(
                {
                    "title": title,
                    "url": entry.get("link", ""),
                    "source": spec.name,
                    "published": when.isoformat(),
                    "categories": spec.categories,
                }
            )
    return rows


def collect_pool(hours: int, specs: list[SourceSpec] | None = None) -> list[dict]:
    cutoff = datetime.now(tz=timezone.utc) - timedelta(hours=hours)
    specs = specs or resolve_specs()
    pool: list[dict] = []
    with ThreadPoolExecutor(max_workers=6) as executor:
        for rows in executor.map(lambda spec: _rows_from_source(spec, cutoff), specs):
            pool.extend(rows)
    logger.info("pool size=%d from %d sources", len(pool), len(specs))
    return pool


def fetch_category(category: Category, pool: list[dict]) -> list[dict]:
    rows = [
        row
        for row in pool
        if (not row.get("categories") or category.key in row["categories"])
        and _matches(row["title"], category.keywords)
    ]

    seen: set[str] = set()
    unique: list[dict] = []
    for item in sorted(rows, key=lambda row: row["published"], reverse=True):
        fingerprint = re.sub(r"[\s\W]+", "", item["title"])[:18]
        if not item["title"] or not item["url"] or fingerprint in seen:
            continue
        seen.add(fingerprint)
        unique.append(item)
    return unique[: category.limit]


def fetch_candidates(hours: int = 30) -> list[Candidate]:
    specs = resolve_specs()
    pool = collect_pool(hours, specs)

    candidates: list[Candidate] = []
    next_id = 1
    used: set[str] = set()
    for category in CATEGORIES:
        items = fetch_category(category, pool)
        fresh: list[dict] = []
        for item in items:
            fingerprint = re.sub(r"[\s\W]+", "", item["title"])[:18]
            if fingerprint in used:
                continue
            used.add(fingerprint)
            fresh.append(item)
        logger.info("category=%s picked=%d", category.key, len(fresh))
        for item in fresh:
            candidates.append(
                Candidate(
                    id=next_id,
                    category=category.key,
                    title=item["title"],
                    url=item["url"],
                    source=item["source"],
                    published=item["published"],
                )
            )
            next_id += 1
    logger.info("candidates total=%d", len(candidates))
    return candidates


def candidates_to_dicts(items: list[Candidate]) -> list[dict]:
    return [asdict(item) for item in items]
