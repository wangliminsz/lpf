"""Catch-all source of Feishu targets: CMS groups + env fallback."""

from __future__ import annotations

import os

from .cms import Group, load_groups


def resolve_targets() -> list[Group]:
    groups = load_groups()
    fallback = os.getenv("FEISHU_WEBHOOK_NEWS", "").strip()
    if fallback and fallback not in {group.webhook for group in groups}:
        groups.append(Group(name="每日资讯群（环境变量）", webhook=fallback, topics=["all"]))
    return groups
