"""Read Feishu group webhooks from the Payload CMS (no PocketBase)."""

from __future__ import annotations

import logging
import os
from datetime import datetime, timezone
from dataclasses import dataclass

import requests

from .topics import infer_topics

logger = logging.getLogger(__name__)


@dataclass
class Group:
    name: str
    webhook: str
    topics: list[str]


def _login(base: str) -> str | None:
    email = os.getenv("CMS_EMAIL", "")
    password = os.getenv("CMS_PASSWORD", "")
    if not (email and password):
        return None
    try:
        response = requests.post(
            f"{base}/api/users/login",
            json={"email": email, "password": password},
            timeout=15,
        )
        response.raise_for_status()
        return response.json().get("token")
    except Exception as exc:
        logger.warning("CMS login failed: %s", exc)
        return None


def load_groups() -> list[Group]:
    base = os.getenv("CMS_BASE_URL", "").rstrip("/")
    if not base:
        return []

    token = _login(base)
    headers = {"Accept": "application/json"}
    if token:
        headers["Authorization"] = f"JWT {token}"

    try:
        response = requests.get(
            f"{base}/api/feishu-groups",
            params={"limit": 100, "depth": 0, "sort": "order"},
            headers=headers,
            timeout=20,
        )
        response.raise_for_status()
        docs = response.json().get("docs", [])
    except Exception as exc:
        logger.warning("CMS groups fetch failed: %s", exc)
        return []

    groups: list[Group] = []
    for doc in docs:
        if doc.get("enabled") is False:
            continue
        webhook = (doc.get("webhook") or "").strip()
        if not webhook.startswith("https://open.feishu.cn/open-apis/bot/v2/hook/"):
            logger.warning("skip invalid webhook: %s", doc.get("title"))
            continue
        groups.append(
            Group(
                name=str(doc.get("title") or "未命名群"),
                webhook=webhook,
                topics=[str(item) for item in (doc.get("topics") or [])],
            )
        )
    logger.info("loaded %d Feishu groups from CMS", len(groups))
    return groups
def load_sources() -> list:
    """Load enabled news sources from the CMS; [] means use built-in defaults."""
    from .fetch import SourceSpec

    base = os.getenv("CMS_BASE_URL", "").rstrip("/")
    if not base:
        return []

    token = _login(base)
    headers = {"Accept": "application/json"}
    if token:
        headers["Authorization"] = f"JWT {token}"

    try:
        response = requests.get(
            f"{base}/api/news-sources",
            params={"limit": 200, "depth": 0, "sort": "order"},
            headers=headers,
            timeout=20,
        )
        response.raise_for_status()
        docs = response.json().get("docs", [])
    except Exception as exc:
        logger.warning("CMS sources fetch failed: %s", exc)
        return []

    specs = []
    for doc in docs:
        if doc.get("enabled") is False:
            continue
        kind = str(doc.get("kind") or "rss")
        url = str(doc.get("url") or "").strip()
        query = str(doc.get("query") or "").strip()
        if kind == "rss" and not url:
            logger.warning("skip rss source without url: %s", doc.get("title"))
            continue
        if kind in {"google", "bing"} and not query:
            logger.warning("skip aggregator source without query: %s", doc.get("title"))
            continue
        keywords = [
            item.strip()
            for item in str(doc.get("keywords") or "").replace("，", ",").split(",")
            if item.strip()
        ]
        categories = [str(item) for item in (doc.get("categories") or [])]
        specs.append(
            SourceSpec(
                name=str(doc.get("title") or kind),
                kind=kind,
                url=url,
                query=query,
                keywords=keywords,
                categories=categories,
            )
        )
    logger.info("loaded %d news sources from CMS", len(specs))
    return specs

def publish_brief(brief) -> str:
    """Upsert the brief into Payload CMS (draft by default). Returns status text."""
    base = os.getenv("CMS_BASE_URL", "").rstrip("/")
    if not base:
        return "skipped (CMS_BASE_URL empty)"

    token = _login(base)
    if not token:
        return "skipped (CMS login failed)"

    headers = {"Content-Type": "application/json", "Authorization": f"JWT {token}"}
    status = os.getenv("CMS_BRIEF_STATUS", "draft")
    payload = {
        "date": brief.date,
        "headline": brief.headline,
        "lead": brief.lead,
        "takeaway": brief.takeaway,
        "riskNote": brief.risk_note,
        "status": status,
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="minutes"),
        "items": [
            {
                "category": pick.candidate.category,
                "topics": infer_topics(
                    pick.candidate.category, pick.candidate.title, pick.note
                ),
                "title": pick.candidate.title,
                "note": pick.note,
                "source": pick.candidate.source,
                "url": pick.candidate.url,
                "published": pick.candidate.published,
            }
            for pick in brief.picks
        ],
    }

    try:
        found = requests.get(
            f"{base}/api/daily-briefs",
            params={"where[date][equals]": brief.date, "limit": 1, "depth": 0},
            headers={"Authorization": f"JWT {token}"},
            timeout=20,
        )
        found.raise_for_status()
        docs = found.json().get("docs", [])
        if docs:
            response = requests.patch(
                f"{base}/api/daily-briefs/{docs[0]['id']}", json=payload, headers=headers, timeout=30
            )
        else:
            response = requests.post(
                f"{base}/api/daily-briefs", json=payload, headers=headers, timeout=30
            )
        response.raise_for_status()
        return f"ok ({status})"
    except Exception as exc:
        logger.warning("CMS brief publish failed: %s", exc)
        return f"failed: {exc}"