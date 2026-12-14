# 融通出海 · 微信小程序

官网（Vue）的小程序版本，内容读取同一套 Payload CMS，便于转发与分享。

## 页面

| 路径 | 说明 |
|---|---|
| `pages/index/index` | 首页：定位、LPF 入门、融资工具、风险红线、关于 |
| `pages/news/list/list` | 出海资讯：每日简报列表（tab） |
| `pages/news/detail/detail?date=YYYY-MM-DD` | 简报详情，按分类分组，可复制原文链接 |
| `pages/insight/list/list` | 洞察：长文列表（tab） |
| `pages/insight/detail/detail?slug=...` | 洞察详情，富文本渲染 |
| `pages/resources/resources` | 资源导航：六大类，折叠展开，复制链接 |
| `pages/glossary/glossary` | 名词解释：24 个术语，支持搜索 |
| `pages/selftest/selftest` | 10 题自测，本地评分，可选回传结果 |
| `pages/contact/contact` | 预约沟通表单，提交到 CMS 并推送飞书（tab） |

## 运行

1. 用微信开发者工具「导入项目」，目录选 `wx_miniapp`。
2. 修改 `utils/config.js` 的 `baseUrl`：
   - 本地调试：`http://localhost:3000`（开发工具需勾选「不校验合法域名」）
   - 上线：填 HTTPS 域名，例如 `https://cms.example.com`
3. 在微信公众平台 → 开发管理 → 服务器域名 → request 合法域名中加入该域名。
4. 编译预览。

## 数据来源

- `GET /api/daily-briefs`（已发布）
- `GET /api/posts`（已发布）
- `GET /api/resources` + `GET /api/globals/landing`
- `POST /api/leads`、`POST /api/self-test-results`

CMS 未启动或域名未配置时，页面会显示「暂时无法加载」提示，不会白屏。

## 发布前检查

- 小程序后台配置 `request` 合法域名（必须 HTTPS、已备案）
- 「预约沟通」与「自测回传」涉及个人信息，需在小程序隐私协议中声明收集用途
- 底部固定免责声明：不构成投资、法律或税务建议；LPF 非银行/放债人牌照
- tabBar 目前使用文字（无图标），如需图标在 `app.json` 的 `tabBar.list` 增加 `iconPath` / `selectedIconPath`
