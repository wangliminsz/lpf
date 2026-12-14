"""Render the brief to a self-contained HTML page."""

from __future__ import annotations

from datetime import datetime
from zoneinfo import ZoneInfo

from django.template.loader import render_to_string

from .llm import Brief

TZ = ZoneInfo("Asia/Shanghai")


def _time_label(iso: str) -> str:
    try:
        return datetime.fromisoformat(iso).astimezone(TZ).strftime("%m-%d %H:%M")
    except ValueError:
        return ""


def render_html(brief: Brief, generated_at: datetime | None = None) -> str:
    groups = []
    for name, summary, picks in brief.by_category():
        groups.append(
            {
                "name": name,
                "summary": summary,
                "picks": [
                    {
                        "title": pick.candidate.title,
                        "note": pick.note,
                        "url": pick.candidate.url,
                        "source": pick.candidate.source,
                        "published": _time_label(pick.candidate.published),
                    }
                    for pick in picks
                ],
            }
        )

    context = {
        "date": brief.date,
        "headline": brief.headline,
        "lead": brief.lead,
        "groups": groups,
        "takeaway": brief.takeaway,
        "risk_note": brief.risk_note,
        "degraded": brief.degraded,
        "generated_at": (generated_at or datetime.now(TZ)).strftime("%Y-%m-%d %H:%M"),
        "total": len(brief.picks),
    }
    return render_to_string("briefing/brief.html", context)
