# 融通出海 · 每日资讯简报（Django）

抓取公开资讯 → DeepSeek 综合 → 生成 HTML（文字版 + 详细版）→ 上传腾讯 COS → 推送飞书群。
不依赖 Docker、不需要 Playwright、不生成图片卡片。

## 目录

```
news-bot/
├── manage.py
├── config/                 # Django 项目配置
├── briefing/
│   ├── sources.py          # RSS 源与分类关键词（可选 Google/Bing 聚合）
│   ├── fetch.py            # 抓取、时间窗过滤、去重
│   ├── llm.py              # DeepSeek 综合（严格 JSON，禁止编造链接）
│   ├── render.py           # 渲染 HTML
│   ├── templates/briefing/brief.html
│   ├── storage.py          # 腾讯 COS 上传（未配置时落本地 out/）
│   ├── feishu.py           # 飞书自定义机器人推送
│   ├── cms.py              # 从 Payload 读取飞书群列表
│   └── management/commands/send_brief.py
└── out/                    # 本地 HTML 产物
```

## 安装

```bash
cd news-bot
python -m venv .venv
# Windows: .\.venv\Scripts\activate    Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # 填入 DeepSeek、COS、CMS 参数
```

## 运行

```bash
# 只生成 HTML、打印预览（不上传、不发送）
python manage.py send_brief --dry-run

# 生成 + 上传 COS，但不推送
python manage.py send_brief --no-send

# 正式：生成 → 上传 → 推送所有启用中的飞书群
python manage.py send_brief

# 指定日期/回溯窗口
python manage.py send_brief --date 2026-12-14 --hours 36
```

## 环境变量

| 变量 | 说明 |
|---|---|
| `DEEPSEEK_API_KEY` | DeepSeek 密钥（缺失时降级为原始标题） |
| `DEEPSEEK_MODEL` | 默认 `deepseek-chat` |
| `COS_SECRET_ID` / `COS_SECRET_KEY` / `COS_REGION` / `COS_BUCKET` | 腾讯 COS |
| `COS_PUBLIC_BASE` | COS 公网域名，如 `https://brief-1250000000.cos.ap-hongkong.myqcloud.com` |
| `COS_KEY_PREFIX` | 对象前缀，如 `go_global/`，最终链接为 `{COS_PUBLIC_BASE}/{prefix}/briefs/YYYY-MM-DD.html` |
| `CMS_BASE_URL` / `CMS_EMAIL` / `CMS_PASSWORD` | Payload 后台，用于读取 `feishu-groups` |
| `FEISHU_WEBHOOK_NEWS` | 兜底群 webhook（CMS 无记录时使用） |
| `AGGREGATOR` | `none`（默认）/ `google` / `bing`，仅在服务器可访问时开启 |

HTML 上传路径固定为 `briefs/YYYY-MM-DD.html`，公网链接即 `{COS_PUBLIC_BASE}/briefs/YYYY-MM-DD.html`。

## 资讯源管理（后台）

后台 http://localhost:3000/admin → 运营 Operations → 资讯源：

| 字段 | 说明 |
|---|---|
| 名称 | 展示为卡片脚注的「数据来源」 |
| 类型 | RSS 源 / Google News 聚合 / Bing News 聚合 |
| RSS 地址 | 类型为 RSS 时必填 |
| 聚合检索词 | 类型为 Google/Bing 时必填（当前网络不可达时自动跳过） |
| 归属分类 | 政策与监管 / 香港 LPF 与基金 / 出海融资与交易 / 市场与资金 / 风险与合规；留空=参与全部 |
| 关键词 | 逗号分隔，命中任一才收录；留空=不过滤 |
| 启用 / 排序 | 控制抓取与顺序 |

Django 每次运行 send_brief 时读取启用中的源；CMS 无数据或不可用时自动回退到
riefing/sources.py 的内置源，保证不会空跑。改完源后立即生效，无需重启服务。
## 飞书群管理

后台 `http://localhost:3000/admin` → 运营 Operations → 飞书群：
新建群记录，填群名、自定义机器人 webhook、订阅内容，勾选启用。
机器人只读取 `enabled` 为真的记录；同一 webhook 自动去重。

## 定时任务

Linux crontab（每天 08:00 Asia/Shanghai）：

```cron
0 8 * * * cd /srv/news-bot && .venv/bin/python manage.py send_brief >> logs/brief.log 2>&1
```

Windows 可用任务计划程序调用 `.venv\Scripts\python.exe manage.py send_brief`。

## 合规

简报只做公开信息聚合与摘要，每条保留来源、时间与原文链接；不推荐个股/基金，不预测收益，
不出现「保本」「稳赚」等表述，页脚固定免责声明。
