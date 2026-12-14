"""Push the brief to Feishu groups as an interactive card."""

from __future__ import annotations

import logging
import time
from dataclasses import dataclass
from datetime import datetime
from zoneinfo import ZoneInfo

import requests

from .llm import Brief

logger = logging.getLogger(__name__)
TZ = ZoneInfo("Asia/Shanghai")

MAX_PARAGRAPH = 260


@dataclass
class SendResult:
    target: str
    ok: bool
    detail: str


def _paragraph(group_name: str, picks) -> str:
    lines: list[str] = []
    for pick in picks[:2]:
        title = pick.candidate.title.strip()
        note = pick.note.strip()
        item = f"{title}——{note}" if note and note not in title else title
        if len(item) > MAX_PARAGRAPH:
            item = item[: MAX_PARAGRAPH - 1] + "…"
        lines.append(item)
    return f"**【{group_name}】**\n\n" + "\n\n".join(lines)


def _sources(brief: Brief) -> str:
    seen: list[str] = []
    for pick in brief.picks:
        name = pick.candidate.source.strip()
        if name and name not in seen:
            seen.append(name)
    return " / ".join(seen[:8])


def build_card(brief: Brief, short_url: str, full_url: str | None) -> dict:
    elements: list[dict] = []

    for name, _summary, picks in brief.by_category():
        elements.append(
            {
                "tag": "div",
                "text": {"tag": "lark_md", "content": _paragraph(name, picks)},
            }
        )

    summary_parts = []
    if brief.takeaway:
        summary_parts.append(f"**建议：**{brief.takeaway}")
    if brief.risk_note:
        summary_parts.append(f"**风险：**{brief.risk_note}")
    if summary_parts:
        elements.append({"tag": "div", "text": {"tag": "lark_md", "content": "\n\n".join(summary_parts)}})

    elements.append({"tag": "hr"})

    stamp = datetime.now(TZ).strftime("%Y-%m-%d %H:%M")
    elements.append(
        {
            "tag": "note",
            "elements": [
                {
                    "tag": "plain_text",
                    "content": f"数据来源：{_sources(brief)} · {brief.date} · 生成于 {stamp}",
                }
            ],
        }
    )

    actions = [
        {
            "tag": "button",
            "text": {"tag": "plain_text", "content": "📖 阅读文字版"},
            "type": "primary",
            "url": f"{short_url}#short",
        },
        {
            "tag": "button",
            "text": {"tag": "plain_text", "content": "📄 阅读详细版"},
            "type": "default",
            "url": f"{full_url or short_url}#full",
        },
    ]
    elements.append({"tag": "action", "actions": actions})

    return {
        "config": {"wide_screen_mode": True, "enable_forward": True},
        "header": {
            "template": "blue",
            "title": {
                "tag": "plain_text",
                "content": f"【出海与 LPF 资讯 · {brief.date}】{brief.headline}",
            },
        },
        "elements": elements,
    }


def send_to_webhook(webhook: str, brief: Brief, short_url: str, full_url: str | None) -> SendResult:
    payload = {
        "msg_type": "interactive",
        "card": build_card(brief, short_url, full_url),
    }
    for attempt in range(1, 4):
        try:
            response = requests.post(webhook, json=payload, timeout=20)
            response.raise_for_status()
            data = response.json()
            code = data.get("code", data.get("StatusCode", 0))
            if code in (0, None):
                return SendResult(target=webhook[-12:], ok=True, detail="ok")
            return SendResult(
                target=webhook[-12:],
                ok=False,
                detail=f"feishu code={code} msg={data.get('msg')}",
            )
        except Exception as exc:
            logger.warning("send attempt %d failed: %s", attempt, exc)
            time.sleep(1.5 * attempt)
    return SendResult(target=webhook[-12:], ok=False, detail="request failed")
