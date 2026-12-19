# 部署清单（hklpf.favor100.site）

代码目录约定 `/home/hklpf`，服务器 Ubuntu 22.04/Debian 12，2C4G 起。
同一域名下：静态前端 + `/api` `/admin` 反代到 Next/Payload，**不需要子域名，也没有 CORS 问题**。

---

## 0. 安装基础环境

```bash
sudo apt update && sudo apt install -y git nginx python3-venv python3-pip sqlite3
# Node 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v && npm -v
```

## 1. 拉代码

```bash
sudo mkdir -p /srv && sudo chown -R $USER:$USER /srv
cd /srv
git clone https://github.com/wangliminsz/lpf.git
cd lpf
```

## 2. 后端（Payload CMS）

```bash
cd /home/hklpf/backend
cp .env.example .env
nano .env
```

`.env` 关键值：

```env
DATABASE_URI=file:./meridian.db
PAYLOAD_SECRET=换成 32 位以上随机串
FRONTEND_URL=https://hklpf.favor100.site
NEXT_PUBLIC_SERVER_URL=https://hklpf.favor100.site
SEED_ADMIN_EMAIL=admin@rongtongchuhai.com
SEED_ADMIN_PASSWORD=首次登录用的强密码
FEISHU_WEBHOOK_URL=你的飞书群机器人 webhook
```

```bash
npm ci
npm run seed          # 建管理员 + 初始化 landing 文案（只跑一次）
npm run seed:content   # 灌入 44 条资源、12 个资讯源、2 篇洞察、1 期简报（幂等）
# 线上已有库时，跑 seed 类脚本要关掉 dev schema push，否则报 index ... already exists
NODE_ENV=production npm run seed:topics
npm run build
npm install -g pm2
pm2 start /home/hklpf/deploy/ecosystem.config.cjs
pm2 save && pm2 startup   # 按提示执行输出的命令，开机自启
curl -s http://127.0.0.1:3000/api/globals/landing | head -c 200
```

> 图片等上传物存 `backend/media/`，备份时不要漏。

## 3. 前端（Vite 静态）

```bash
cd /home/hklpf/frontend
printf 'VITE_CMS_URL=https://hklpf.favor100.site\n' > .env.production
npm ci
npm run build
ls dist   # 应看到 index.html / news.html / insight.html
```

## 4. Nginx + HTTPS

```bash
sudo cp /home/hklpf/deploy/nginx-hklpf.conf /etc/nginx/sites-available/hklpf.conf
sudo ln -sf /etc/nginx/sites-available/hklpf.conf /etc/nginx/sites-enabled/hklpf.conf
sudo rm -f /etc/nginx/sites-enabled/default
sudo mkdir -p /var/www/certbot

# 让 nginx(www-data) 能进入用户主目录读取 dist
sudo chmod o+x /home/hklpf
sudo chmod -R o+rX /home/hklpf/frontend/dist
```

首次签发证书（避免 443 配置因缺证书报错）：先用 certbot 的 `--standalone`，或临时把 443 server 段注释后：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d hklpf.favor100.site
sudo nginx -t && sudo systemctl reload nginx
```

验证：

```bash
curl -I https://hklpf.favor100.site
curl -s https://hklpf.favor100.site/api/globals/landing | head -c 120
```

后台：`https://hklpf.favor100.site/admin`

## 5. 资讯机器人（Django）

```bash
cd /home/hklpf/news-bot
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env && nano .env
```

`.env` 关键值：

```env
DEEPSEEK_API_KEY=...
COS_SECRET_ID=...
COS_SECRET_KEY=...
COS_REGION=ap-guangzhou
COS_BUCKET=bkkschool-1304214433
COS_PUBLIC_BASE=https://bkkschool-1304214433.cos.ap-guangzhou.myqcloud.com
COS_KEY_PREFIX=go_global/
CMS_BASE_URL=https://hklpf.favor100.site
CMS_EMAIL=admin@rongtongchuhai.com
CMS_PASSWORD=后台密码
CMS_BRIEF_STATUS=published
FEISHU_WEBHOOK_NEWS=每日资讯群 webhook
```

先预览、再正式：

```bash
python manage.py send_brief --dry-run
python manage.py send_brief --no-send
python manage.py send_brief
```

定时（每天 08:00）：

```bash
crontab -e
# 0 8 * * * cd /home/hklpf/news-bot && .venv/bin/python manage.py send_brief >> /var/log/lpf-brief.log 2>&1
```

## 6. 小程序

- `wx_miniapp/utils/config.js`：`baseUrl: 'https://hklpf.favor100.site'`
- 微信公众平台 → 开发管理 → 服务器域名 → request 合法域名添加该域名
- 重新编译上传体验版

## 7. 上线后自检

- 首页、`/news.html`、`/insight.html`、`/admin` 均可访问
- 首页资源导航有 44 条；洞察有 2 篇；出海资讯有当日简报
- 提交一次预约表单，确认后台「预约沟通」有记录且飞书群收到卡片
- 跑一次 `send_brief --dry-run` 确认抓取正常
- 备份：`backend/meridian.db` + `backend/media/` + `news-bot/out/`


## 8. 每日备份

```bash
sudo chmod +x /home/hklpf/deploy/backup.sh
bash /home/hklpf/deploy/backup.sh     # 手动跑一次验证
crontab -e
# 10 3 * * * bash /home/hklpf/deploy/backup.sh >> /var/log/lpf-backup.log 2>&1
```

默认备份到 `/home/hklpf/backups/<日期-时间>/`，保留 14 天，内容：

- `meridian.db`（`sqlite3 .backup` 一致性快照）
- `media.tar.gz`（后台上传的图片/文件）
- `briefs.tar.gz`（简报 HTML 产物）

如需异地容灾，装 coscmd 后脚本会自动上传到 COS：

```bash
pip3 install coscmd
coscmd config -a <SecretId> -s <SecretKey> -b <Bucket> -r <Region>
```

恢复：`pm2 stop lpf-cms` → 用备份的 `meridian.db` 覆盖 `backend/meridian.db` → 解压 `media.tar.gz` 到 `backend/` → `pm2 start lpf-cms`。

## 常见问题

| 现象 | 处理 |
|---|---|
| `/admin` 打不开或样式丢失 | 检查 Nginx 是否代理了 `/_next/`，并确认 pm2 进程在跑 |
| 前端内容为空（走 fallback） | 检查 `frontend/.env.production` 的 `VITE_CMS_URL` 并重新 `npm run build` |
| CORS 报错 | 同域部署不应出现；若改用子域名，需在 `payload.config.ts` 的 cors 增加前端域名 |
| 上传图片 404 | 确认 `location /media/` 代理存在，且 `backend/media` 有写权限 |
| 飞书收不到 | 检查 `FEISHU_WEBHOOK_URL` / 群记录 enabled；看 `pm2 logs lpf-cms` 与 `/var/log/lpf-brief.log` |
