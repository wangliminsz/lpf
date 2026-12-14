"""Publish the rendered HTML to Tencent COS (or a local folder as fallback)."""

from __future__ import annotations

import logging
import os
from dataclasses import dataclass
from pathlib import Path

logger = logging.getLogger(__name__)


@dataclass
class PublishResult:
    key: str
    url: str | None
    local_path: Path | None


def _cos_client():
    from qcloud_cos import CosConfig, CosS3Client

    secret_id = os.getenv("COS_SECRET_ID", "")
    secret_key = os.getenv("COS_SECRET_KEY", "")
    region = os.getenv("COS_REGION", "")
    if not (secret_id and secret_key and region):
        return None
    config = CosConfig(Region=region, SecretId=secret_id, SecretKey=secret_key, Scheme="https")
    return CosS3Client(config)


def save_local(html: str, date: str, out_dir: Path) -> Path:
    out_dir.mkdir(parents=True, exist_ok=True)
    path = out_dir / f"{date}.html"
    path.write_text(html, encoding="utf-8")
    return path


def publish_html(html: str, date: str, out_dir: Path) -> PublishResult:
    prefix = os.getenv("COS_KEY_PREFIX", "").strip().strip("/")
    key = f"{prefix}/briefs/{date}.html" if prefix else f"briefs/{date}.html"
    out_dir.mkdir(parents=True, exist_ok=True)
    local_path = out_dir / f"{date}.html"
    local_path.write_text(html, encoding="utf-8")

    bucket = os.getenv("COS_BUCKET", "")
    public_base = os.getenv("COS_PUBLIC_BASE", "").rstrip("/")
    client = _cos_client()

    if client and bucket and public_base:
        try:
            client.put_object(
                Bucket=bucket,
                Key=key,
                Body=html.encode("utf-8"),
                ContentType="text/html; charset=utf-8",
                CacheControl="public, max-age=300",
                ACL="public-read",
            )
            url = f"{public_base}/{key}"
            logger.info("uploaded to COS: %s", url)
            return PublishResult(key=key, url=url, local_path=local_path)
        except Exception as exc:
            logger.error("COS upload failed: %s", exc)

    logger.warning("COS not configured; HTML saved locally at %s", local_path)
    return PublishResult(key=key, url=None, local_path=local_path)
