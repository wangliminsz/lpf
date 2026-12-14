"""DeepSeek synthesis: turn candidate headlines into a structured brief."""

from __future__ import annotations

import json
import logging
import os
import re
from dataclasses import dataclass

import requests

from .fetch import Candidate
from .sources import CATEGORIES

logger = logging.getLogger(__name__)

API_BASE = os.getenv("DEEPSEEK_BASE_URL", "https://api.deepseek.com").rstrip("/")
API_KEY = os.getenv("DEEPSEEK_API_KEY", "")
MODEL = os.getenv("DEEPSEEK_MODEL", "deepseek-chat")

SYSTEM_PROMPT = """你是「融通出海」的资讯编辑，读者是中国出海企业的老板与财务负责人，关注香港 LPF、
境外融资、跨境资金与合规。你的任务是从给定新闻候选中挑选真正重要的 10-12 条，写成中文简报。

硬性规则：
1. 只能使用候选列表中出现的 id，不得编造新闻、数据、机构或链接。
2. 不推荐任何股票、基金或产品，不预测收益，不出现「稳赚」「保本」「必涨」等表述。
3. 语气克制、具体，讲清「发生了什么 / 对出海企业意味着什么」，不写空话。\n3.1 note 不得复述标题、不得与标题重复用词，只写新增的影响判断或下一步动作，40-70 字。
4. 输出严格 JSON，不要 Markdown 代码块，不要解释。

JSON 结构：
{
  "headline": "20 字以内的当日主题",
  "lead": "80-140 字的当日综述",
  "picks": [{"id": 3, "note": "60 字以内的解读，说明与出海融资/合规的关系"}],
  "takeaway": "60-90 字，给老板的一句行动建议",
  "risk_note": "40-80 字，当日最需要盯住的风险"
}
每个出现的分类至少挑 1 条，尽量 2-3 条；picks 总数 10-12 条（候选不足时按实际数量），按分类顺序排列。"""


@dataclass
class Pick:
    candidate: Candidate
    note: str


@dataclass
class Brief:
    date: str
    headline: str
    lead: str
    picks: list[Pick]
    takeaway: str
    risk_note: str
    degraded: bool = False

    def by_category(self) -> list[tuple[str, str, list[Pick]]]:
        groups: list[tuple[str, str, list[Pick]]] = []
        for category in CATEGORIES:
            items = [pick for pick in self.picks if pick.candidate.category == category.key]
            if items:
                groups.append((category.name, category.summary, items))
        for pick in self.picks:
            if pick.candidate.category not in {category.key for category in CATEGORIES}:
                groups.append(("其他", "未分类", [pick]))
        return groups


def _call_deepseek(payload: dict) -> dict:
    response = requests.post(
        f"{API_BASE}/chat/completions",
        timeout=120,
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
        },
        json={
            "model": MODEL,
            "temperature": 0.3,
            "response_format": {"type": "json_object"},
            "messages": payload["messages"],
        },
    )
    response.raise_for_status()
    content = response.json()["choices"][0]["message"]["content"]
    return json.loads(content)


def _strip_fence(text: str) -> str:
    return re.sub(r"^```(?:json)?|```$", "", text.strip(), flags=re.MULTILINE).strip()


def _fallback(date: str, candidates: list[Candidate]) -> Brief:
    logger.warning("LLM unavailable, using degraded brief")
    picks = [Pick(candidate=item, note=f"来源：{item.source}") for item in candidates[:12]]
    return Brief(
        date=date,
        headline="今日出海与 LPF 资讯速览",
        lead="自动摘要暂不可用，以下为按分类抽取的原始标题，请点击原文核对后再引用。",
        picks=picks,
        takeaway="本期为降级模式，建议人工复核后再对外引用。",
        risk_note="自动摘要失败，风险提示未生成。",
        degraded=True,
    )


def synthesize(date: str, candidates: list[Candidate]) -> Brief:
    if not candidates:
        return _fallback(date, candidates)
    if not API_KEY:
        logger.warning("DEEPSEEK_API_KEY missing")
        return _fallback(date, candidates)

    grouped: dict[str, list[dict]] = {}
    for item in candidates:
        grouped.setdefault(item.category, []).append(item.for_prompt())

    category_lines = []
    for category in CATEGORIES:
        rows = grouped.get(category.key, [])
        if not rows:
            continue
        category_lines.append(f"## {category.name}（{category.key}）")
        for row in rows:
            category_lines.append(
                f"- id={row['id']} | {row['title']} | 来源：{row['source']}"
            )

    user_prompt = (
        f"日期：{date}\n\n候选新闻：\n" + "\n".join(category_lines) + "\n\n请输出 JSON。"
    )

    for attempt in range(1, 4):
        try:
            data = _call_deepseek(
                {"messages": [
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": user_prompt},
                ]}
            )
            by_id = {item.id: item for item in candidates}
            picks: list[Pick] = []
            for row in data.get("picks", []):
                try:
                    candidate = by_id[int(row["id"])]
                except (KeyError, TypeError, ValueError):
                    continue
                note = str(row.get("note", "")).strip()
                picks.append(Pick(candidate=candidate, note=note))
            covered = {pick.candidate.category for pick in picks}
            available = {item.category for item in candidates}
            missing = available - covered
            minimum = min(10, len(candidates))
            if (len(picks) < minimum or missing) and attempt < 3:
                raise ValueError(
                    f"incomplete picks: {len(picks)}/{minimum}, missing={sorted(missing)}"
                )
            if len(picks) < 5:
                raise ValueError(f"too few valid picks: {len(picks)}")
            return Brief(
                date=date,
                headline=str(data.get("headline", "")).strip() or "出海与 LPF 观察",
                lead=str(data.get("lead", "")).strip(),
                picks=picks,
                takeaway=str(data.get("takeaway", "")).strip(),
                risk_note=str(data.get("risk_note", "")).strip(),
            )
        except Exception as exc:
            logger.warning("LLM attempt %d failed: %s", attempt, exc)

    return _fallback(date, candidates)
