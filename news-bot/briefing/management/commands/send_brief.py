"""Build, publish and distribute the daily 出海 / LPF brief."""

from __future__ import annotations

import logging
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from django.conf import settings
from django.core.management.base import BaseCommand

from briefing.cms import publish_brief
from briefing.fetch import fetch_candidates
from briefing.feishu import send_to_webhook
from briefing.llm import Brief, synthesize
from briefing.render import render_html
from briefing.storage import publish_html, save_local
from briefing.targets import resolve_targets

logger = logging.getLogger(__name__)
TZ = ZoneInfo("Asia/Shanghai")


class Command(BaseCommand):
    help = "抓取公开资讯 → DeepSeek 综合 → 生成 HTML → 上传 COS → 推送飞书群"

    def add_arguments(self, parser) -> None:
        parser.add_argument("--date", help="简报日期 YYYY-MM-DD，默认今天（Asia/Shanghai）")
        parser.add_argument("--hours", type=int, default=30, help="回溯小时数，默认 30")
        parser.add_argument("--dry-run", action="store_true", help="只生成 HTML，不上传、不发送")
        parser.add_argument("--no-send", action="store_true", help="生成并上传，但不推送飞书")

    def handle(self, *args, **options) -> None:
        date = options.get("date") or datetime.now(TZ).strftime("%Y-%m-%d")
        dry_run: bool = options["dry_run"]
        no_send: bool = options["no_send"] or dry_run

        self.stdout.write(f"[1/5] 抓取资讯 date={date} hours={options['hours']}")
        candidates = fetch_candidates(hours=options["hours"])
        if not candidates:
            self.stderr.write("没有抓到任何候选新闻，终止。")
            return

        self.stdout.write(f"[2/5] DeepSeek 综合，候选 {len(candidates)} 条")
        brief: Brief = synthesize(date, candidates)

        self.stdout.write("[3/5] 渲染 HTML")
        html = render_html(brief)
        out_dir: Path = settings.BASE_DIR / "out"
        if dry_run:
            local_path = save_local(html, date, out_dir)
            self.stdout.write(self.style.SUCCESS(f"dry-run 完成：{local_path}"))
            self._print_preview(brief)
            return
        result = publish_html(html, date, out_dir)

        if not result.url:
            self.stderr.write(
                "COS 未配置（COS_SECRET_ID / COS_SECRET_KEY / COS_REGION / COS_BUCKET / "
                "COS_PUBLIC_BASE），已保存本地 HTML；飞书将只发送文字内容。"
            )

        self.stdout.write(f"[4/5] 已发布：{result.url or result.local_path}")
        self.stdout.write(f"      写入 CMS：{publish_brief(brief)}")

        if no_send:
            self.stdout.write("已跳过推送（--no-send）。")
            return

        targets = resolve_targets()
        if not targets:
            self.stderr.write("没有可用的飞书群 webhook（CMS 与 FEISHU_WEBHOOK_NEWS 均为空）。")
            return

        if not result.url:
            self.stderr.write("缺少公网链接，取消推送以避免发出无效链接。")
            return

        self.stdout.write(f"[5/5] 推送到 {len(targets)} 个群")
        failures = 0
        for group in targets:
            outcome = send_to_webhook(group.webhook, brief, result.url, result.url)
            if outcome.ok:
                self.stdout.write(self.style.SUCCESS(f"  ✓ {group.name}"))
            else:
                failures += 1
                self.stderr.write(f"  ✗ {group.name}: {outcome.detail}")

        if failures:
            raise SystemExit(1)

    def _print_preview(self, brief: Brief) -> None:
        self.stdout.write("")
        self.stdout.write(self.style.MIGRATE_HEADING(f"{brief.date} · {brief.headline}"))
        self.stdout.write(brief.lead)
        for name, _summary, picks in brief.by_category():
            self.stdout.write(f"\n{name}")
            for pick in picks:
                self.stdout.write(f"  - {pick.candidate.title}")
                if pick.note:
                    self.stdout.write(f"    {pick.note}")
        self.stdout.write(f"\n建议：{brief.takeaway}")
        self.stdout.write(f"风险：{brief.risk_note}")
