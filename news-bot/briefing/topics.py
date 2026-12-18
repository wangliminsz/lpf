"""Map a brief item to the six site topics.

The CMS `daily-briefs.items[].topics` field drives the miniapp filters. Judge
from the headline only: the generated note often contains generic words such as
"跨境" or "基金", which would tag unrelated stories.
"""

from __future__ import annotations

TOPIC_RULES: list[tuple[str, list[str]]] = [
    (
        "hk_listing",
        [
            "港股", "港交所", "联交所", "递表", "招股", "招股书", "18A", "18C",
            "GEM", "主板上市", "香港上市", "H股", "红筹", "上市规则", "披露易",
            "挂牌",
        ],
    ),
    (
        "hk_fund",
        [
            "LPF", "有限合伙基金", "有限合伙", "私募基金", "私募", "创投",
            "风投", "资产管理", "家族办公室", "SFC", "证监会", "金管局",
            "基金落户", "基金注册", "开曼基金",
        ],
    ),
    (
        "bond_scf",
        [
            "债券", "发债", "点心债", "美元债", "供应链金融", "保理",
            "应收账款", "票据", "ABS", "REIT", "资产证券化", "信用债",
            "境外债", "债市",
        ],
    ),
    (
        "go_global",
        [
            "出海", "境外投资", "ODI", "跨境投融资", "跨境架构", "离岸架构",
            "香港公司", "境外上市", "全球化", "海外并购", "东南亚", "中东",
        ],
    ),
    (
        "trust",
        ["家族信托", "信托", "财富传承", "家族办公室", "受托人", "家办"],
    ),
    (
        "insurance",
        ["保险", "保监局", "人寿", "年金", "重疾", "保单", "保险业"],
    ),
]


def infer_topics(category: str, title: str, note: str = "") -> list[str]:
    """Return up to three topic keys for one brief item.

    `category` and `note` are accepted for call-site stability; matching uses the
    headline only so a generic note cannot re-tag an unrelated story.
    """
    topics: list[str] = []
    for key, keywords in TOPIC_RULES:
        if any(keyword in title for keyword in keywords):
            topics.append(key)
    return topics[:3]
