"""News source definitions for the daily 出海 / LPF briefing.

Primary sources are public RSS feeds that are reachable from mainland / HK
networks (verified). An optional aggregator (Google News or Bing News RSS) can
be enabled where it is reachable, to widen coverage.
"""

from __future__ import annotations

import os
from dataclasses import dataclass, field
from urllib.parse import quote


def google_rss(query: str) -> str:
    return (
        "https://news.google.com/rss/search?q="
        f"{quote(f'{query} when:2d')}&hl=zh-CN&gl=CN&ceid=CN:zh-Hans"
    )


def bing_rss(query: str) -> str:
    return f"https://www.bing.com/news/search?q={quote(query)}&format=RSS&mkt=zh-CN"


AGGREGATOR = os.getenv("AGGREGATOR", "none").lower()


def aggregator_urls(query: str) -> list[str]:
    if AGGREGATOR == "google":
        return [google_rss(query)]
    if AGGREGATOR == "bing":
        return [bing_rss(query)]
    return []


@dataclass
class Feed:
    name: str
    url: str
    # None = general feed, filtered by category keywords only
    keywords: list[str] | None = None


@dataclass
class Category:
    key: str
    name: str
    summary: str
    keywords: list[str]
    queries: list[str] = field(default_factory=list)
    limit: int = 4


FEEDS: list[Feed] = [
    Feed(
        name="港交所 新闻发布",
        url="https://www.hkex.com.hk/Services/RSS-Feeds/News-Releases?sc_lang=zh-HK",
        keywords=[
            "上市", "IPO", "招股", "GEM", "主板", "18A", "18C", "新股",
            "基金", "LPF", "债券", "沪深港通", "互联互通", "上市规则",
        ],
    ),
    Feed(
        name="港交所 联交所",
        url="https://www.hkex.com.hk/Services/RSS-Feeds/The-Stock-Exchange-of-Hong-Kong-Limited?sc_lang=zh-HK",
    ),
    Feed(
        name="香港证监会 新闻稿",
        url="https://www.sfc.hk/TC/RSS-Feeds/Press-releases",
    ),
    Feed(
        name="香港证监会 通函",
        url="https://www.sfc.hk/TC/RSS-Feeds/Circulars",
    ),
    Feed(
        name="香港政府新闻公报",
        url="https://www.info.gov.hk/gia/rss/general_zh.xml",
        keywords=["基金", "证监会", "有限合伙", "家族办公室", "投资", "税务", "上市", "金融"],
    ),
    Feed(name="界面新闻", url="https://a.jiemian.com/index.php?m=article&a=rss"),
    Feed(name="钛媒体", url="https://www.tmtpost.com/rss.xml"),
    Feed(name="华尔街见闻", url="https://dedicated.wallstreetcn.com/rss.xml"),
    Feed(name="新浪财经", url="https://rss.sina.com.cn/roll/finance/hot_roll.xml"),
    Feed(name="中国新闻网", url="http://www.chinanews.com.cn/rss/scroll-news.xml"),
    Feed(name="经济观察报", url="https://www.eeo.com.cn/rss.xml"),
    Feed(name="雷锋网", url="https://www.leiphone.com/feed"),
    Feed(name="爱范儿", url="https://www.ifanr.com/feed"),
    Feed(name="极客公园", url="https://www.geekpark.net/rss"),
    Feed(name="199IT 数据资讯", url="https://www.199it.com/feed"),
    Feed(name="雪球热帖", url="https://xueqiu.com/hots/topic/rss"),
]


CATEGORIES: list[Category] = [
    Category(
        key="policy",
        name="政策与监管",
        summary="境外投资、备案、出口管制与主管部门口径",
        queries=[
            "商务部 境外投资",
            "发改委 境外投资 备案",
            "中国 出口管制",
            "证监会 境外上市 备案",
        ],
        keywords=[
            "境外投资", "备案", "商务部", "发改委", "出口管制", "外汇", "跨境",
            "监管", "新规", "政策", "审批",
        ],
        limit=4,
    ),
    Category(
        key="hk_fund",
        name="香港 LPF 与基金",
        summary="有限合伙基金、SFC 监管、家办与落户动态",
        queries=[
            "有限合伙基金 香港",
            "LPF 香港",
            "香港 私募基金",
            "香港 家族办公室",
        ],
        keywords=[
            "有限合伙", "LPF", "私募基金", "创投基金", "家族办公室",
            "证监会", "资产管理", "私募", "募资", "香港基金", "基金落户",
            "基金", "香港",
        ],
        limit=4,
    ),
    Category(
        key="deals",
        name="出海融资与交易",
        summary="跨境融资、并购、港股与境外上市进展",
        queries=[
            "中国企业 出海 融资",
            "跨境并购",
            "港股 IPO",
            "境外上市",
        ],
        keywords=[
            "融资", "并购", "IPO", "港股", "发债", "募资", "出海",
            "估值", "收购", "递表", "上市计划", "招股", "定增", "跨境",
        ],
        limit=4,
    ),
    Category(
        key="markets",
        name="市场与资金",
        summary="利率、汇率与港股资金面，影响融资成本",
        queries=["离岸人民币 汇率", "美联储 利率", "港股 恒生指数"],
        keywords=[
            "汇率", "利率", "美联储", "人民币", "港股", "恒生", "美债",
            "通胀", "降息", "加息", "债市",
        ],
        limit=3,
    ),
    Category(
        key="risk",
        name="风险与合规",
        summary="制裁、反洗钱、关税与数据合规提醒",
        queries=["反洗钱 香港", "美国 制裁 中国企业", "关税 出口", "数据合规 出海"],
        keywords=[
            "制裁", "反洗钱", "出口管制", "关税", "数据合规", "数据安全",
            "数据泄露", "罚款", "调查", "处罚", "黑名单", "禁令", "审查", "监管",
        ],
        limit=3,
    ),
]

CATEGORY_BY_KEY = {category.key: category for category in CATEGORIES}
