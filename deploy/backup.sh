#!/usr/bin/env bash
# 每日备份：SQLite + 上传文件 + 简报产物
# 用法：bash deploy/backup.sh        或加入 crontab
set -euo pipefail

ROOT="${ROOT:-/home/hklpf}"
DEST="${BACKUP_DIR:-/home/hklpf/backups}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%F-%H%M)"
TARGET="$DEST/$STAMP"

mkdir -p "$TARGET"

# 1) SQLite 一致性备份（不要直接 cp 正在写的库）
sqlite3 "$ROOT/backend/meridian.db" ".backup '$TARGET/meridian.db'"

# 2) 上传的图片/文件
if [ -d "$ROOT/backend/media" ]; then
  tar -czf "$TARGET/media.tar.gz" -C "$ROOT/backend" media
fi

# 3) 简报 HTML 产物（不存在则跳过）
if [ -d "$ROOT/news-bot/out" ]; then
  tar -czf "$TARGET/briefs.tar.gz" -C "$ROOT/news-bot" out
fi

# 4) 可选：同步到腾讯 COS（需先 pip install coscmd 并完成 coscmd config）
if command -v coscmd >/dev/null 2>&1; then
  coscmd upload -r "$TARGET" "backup/$STAMP/"
fi

# 5) 清理过期备份
find "$DEST" -mindepth 1 -maxdepth 1 -type d -mtime "+$KEEP_DAYS" -exec rm -rf {} +

echo "[backup] $(date '+%F %T') done -> $TARGET"
du -sh "$TARGET"
