# lpf

# 融通出海 · 香港 LPF 介绍站

面向中国企业出海场景的香港有限合伙基金（LPF, Limited Partnership Fund）科普与项目初筛网站。

- `frontend/` — Vue 3 + TypeScript + Vite，自定义金色·墨色设计令牌，无 UI 框架。
- `backend/` — Payload CMS 3 on Next.js + SQLite：落地页 Global、资源导航（Resources）、预约线索（Leads）、媒体与用户。

设计方向：墨色底 + 香槟金（`#c9a25c`），Noto Serif SC 标题 / Noto Sans SC 正文，轻玻璃拟态，克制的入场动效并支持 `prefers-reduced-motion`。

## 合规基调

全站为制度科普与项目初筛，**不公开募集资金、不代收任何投资款、不承诺保本或固定收益、不构成放贷牌照**。基金份额发行、募资与投资决策须由持牌机构及香港律师、会计师完成。

## 本地运行

```bash
# 1. CMS (http://localhost:3000)
cd backend
npm install
cp .env.example .env        # 配置 PAYLOAD_SECRET
npm run seed                # 创建 sqlite 库、管理员与全站中文内容
npm run dev

# 2. 前端 (http://localhost:5173)
cd frontend
npm install
cp .env.example .env        # VITE_CMS_URL=http://localhost:3000
npm run dev
```

管理后台：http://localhost:3000/admin — `admin@rongtongchuhai.com`，密码由 seed 时的 `SEED_ADMIN_PASSWORD` 决定（首次登录后请修改）。

未配置 `VITE_CMS_URL` 时，前端使用内置中文兜底内容（`src/data/fallback.ts`），预约表单在本地排队，页面可独立运行。

## 内容模型

| 接口 | 用途 |
| --- | --- |
| `GET /api/globals/landing` | 首屏、LPF 入门、出海场景、融资工具箱、8 步流程、价值、信任、文章、风险红线、自测、资源导航、关于、CTA、页脚 |
| `GET /api/resources` | 资源导航条目（机构名录 / 政策监管 / 案例复盘 / 工具模板 / 术语百科），按分类聚合 |
| `POST /api/leads` | 预约架构初谈（公开创建，认证后读取） |
| `GET /api/media` | 上传图片 |

后台 **Content → Landing page** 编辑各分组；**Resources** 维护资源条目。Vue 端拉取 Global 后与类型化兜底内容合并，部分字段缺失不会破坏页面。

### 补资源导航条目

`refer-01/refer-03-refer-website.txt` 中的五类资源可在后台 **Resources** 逐条录入（标题、分类、机构、链接、摘要），保存后前端自动按分类展示，未录入的分类显示「整理中」。

## 构建

```bash
cd frontend && npm run build      # 类型检查 + 生产包 dist/
cd backend && npm run build       # Next 生产构建
```

建议 Node 24.22+（或 22.23+）以匹配 Payload 3 工具链。
