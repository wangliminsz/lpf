// 六大板块：CMS（globals/topics）优先，接口不可用时用这里的兜底文案
const TOPICS = [
  {
    key: 'hk_listing',
    name: '香港上市与资本市场',
    short: '上市 IPO',
    tagline: '从改制、递表到挂牌，把路径与门槛讲清楚',
    summary: [
      '香港是中国企业对接国际资本最成熟的窗口之一：主板、GEM、18A/18C 等不同通道，对应不同的规模、行业与合规要求。',
      '这个板块关注上市前的架构重组、财务与合规准备、中介团队分工、递表与聆讯节奏，以及上市后的再融资与投资者关系。',
    ],
    faqs: [
      {
        question: '什么样的企业适合考虑香港上市？',
        answer:
          '通常需要具备可验证的经营记录、规范的财务与治理、清晰的股权与业务结构，以及可持续的盈利能力或符合特定章节的条件。是否适合要由保荐人与专业团队正式评估。',
      },
      {
        question: '本板块会提供保荐或承销服务吗？',
        answer:
          '不会。本板块只做制度与流程科普；保荐、承销、法律与审计服务须由相应持牌机构承接。',
      },
    ],
    disclaimer:
      '本板块内容仅用于上市制度与流程的科普，不构成保荐、承销、法律、审计、税务或投资建议，也不构成对任何上市安排的承诺。',
    status: 'live',
    order: 1,
  },
  {
    key: 'hk_fund',
    name: '香港 LPF 基金与私募',
    short: 'LPF 基金',
    tagline: '用本地有限合伙载体，组织愿意承担风险的专业资本',
    summary: [
      '香港有限合伙基金（LPF）自 2020 年实施，为私募资本提供本地注册的有限合伙载体：GP 管理、LP 出资，通过有限合伙协议约定出资、分配、退出与违约。',
      '它不是银行、不是放债人牌照，也不是低成本资金池；本板块聚焦结构、募资边界与治理安排。',
    ],
    faqs: [
      {
        question: 'LPF 可以公开募资吗？',
        answer: '不可以。LPF 属于私募载体，只能向特定对象（多为专业投资者）募集，不得向不特定公众公开宣传。',
      },
      {
        question: 'LPF 能保证收益吗？',
        answer: '不能。任何保本、固定收益或刚性兑付的承诺都不应出现在合规的基金安排里。',
      },
    ],
    disclaimer:
      '本板块内容仅用于基金制度与结构的科普，不构成募资、投资、法律或税务建议，也不构成对任何基金份额的要约或招揽。',
    status: 'live',
    order: 2,
  },
  {
    key: 'bond_scf',
    name: '债券与供应链金融',
    short: '债券 / 供应链',
    tagline: '围绕真实交易与现金流，理解债性资金的成本与边界',
    summary: [
      '债券与供应链金融解决的是有真实订单、应收或资产的企业在扩张期的流动性问题：前者面向公开或定向的债性融资，后者围绕贸易链条上的应收、存货与预付。',
      '债性资金最怕期限错配与贸易造假，本板块重点讲清钱从哪来、怎么还、还不上怎么办。',
    ],
    faqs: [
      {
        question: '供应链金融看什么？',
        answer:
          '核心是真实贸易背景与回款闭环：订单、发票、物流、验收与付款记录能否相互印证，核心企业信用是否可传导，资金是否按约定路径回流。',
      },
      {
        question: '本板块会撮合发债或提供放贷吗？',
        answer:
          '不会。本板块只做工具与结构的科普；发行、承销、放贷与担保须由相应持牌机构依法开展。',
      },
    ],
    disclaimer:
      '本板块内容仅用于债性融资工具与供应链金融的科普，不构成证券发行、放贷、担保、投资或法律建议，也不构成任何融资承诺。',
    status: 'live',
    order: 3,
  },
  {
    key: 'go_global',
    name: '企业出海与跨境架构',
    short: '跨境架构',
    tagline: '从订单落地到资金回流，把跨境经营的结构想清楚',
    summary: [
      '出海不是注册一家海外公司那么简单：主体选择、股权与协议控制、税务居民、外汇路径与本地合规，都会影响后续融资与退出。',
      '结构服务于业务：先有真实订单、交付与回款，再谈架构优化。',
    ],
    faqs: [
      {
        question: '出海第一步应该先做什么？',
        answer:
          '先明确业务模式与资金路径：卖给谁、怎么交付、钱怎么收、成本怎么付、利润留在哪里。架构是这些问题的结果，而不是起点。',
      },
    ],
    disclaimer:
      '本板块内容仅用于跨境经营架构的科普，不构成法律、税务、外汇或投资建议；具体安排须由专业顾问按实际情况判断。',
    status: 'live',
    order: 4,
  },
  {
    key: 'trust',
    name: '家族信托与财富传承',
    short: '家族信托',
    tagline: '把控制权、受益权与传承安排分开设计',
    summary: [
      '家族信托解决的是财富跨代传递中的控制、分配与风险隔离问题：谁设、谁管、谁受益、什么条件下分配，都要在设立时写清楚。',
      '信托不是避税工具，也不是万能隔离墙；效果取决于设立地法律、资产类型与设立时的真实意图。',
    ],
    faqs: [
      {
        question: '家族信托一般由谁设立、由谁管理？',
        answer:
          '通常由委托人设立，受托人（多为持牌信托公司）按信托契约管理资产，受益人按约定获得分配；部分架构还会设置保护人或投资顾问角色。',
      },
    ],
    disclaimer:
      '本板块内容仅用于家族信托与传承安排的科普，不构成法律、税务、信托或投资建议；信托设立与资产管理须由持牌受托人及专业顾问办理。',
    status: 'coming',
    order: 5,
  },
  {
    key: 'insurance',
    name: '香港保险与财富保障',
    short: '香港保险',
    tagline: '先看保障需求，再看产品与合规边界',
    summary: [
      '香港保险市场产品丰富，但保险是保障工具，不是收益承诺：先明确家庭与企业的风险缺口，再讨论产品类型、币种与持有期限。',
      '本板块只做制度与常识科普，不销售、不比较、不推荐任何保险产品。',
    ],
    faqs: [
      {
        question: '分红或演示收益是保证的吗？',
        answer:
          '不是。分红与演示收益通常包含非保证部分，实际结果取决于投资表现与保险公司安排。',
      },
    ],
    disclaimer:
      '本板块内容仅用于保险制度与常识科普，不构成保险销售、产品推荐、投资或法律建议；投保与理赔须通过持牌保险中介及保险公司办理。',
    status: 'coming',
    order: 6,
  },
]

const TOPIC_LABELS = {}
const TOPIC_SHORTS = {}
TOPICS.forEach(function (item) {
  TOPIC_LABELS[item.key] = item.name
  TOPIC_SHORTS[item.key] = item.short
})

function cloneTopic(item) {
  return {
    key: item.key,
    name: item.name || TOPIC_LABELS[item.key] || item.key,
    short: item.short || TOPIC_SHORTS[item.key] || item.name || item.key,
    tagline: item.tagline || '',
    summary: Array.isArray(item.summary) ? item.summary : [],
    faqs: (Array.isArray(item.faqs) ? item.faqs : []).map(function (faq) {
      return {
        question: faq.question || faq.q || '',
        answer: faq.answer || faq.a || '',
      }
    }),
    disclaimer: item.disclaimer || '',
    status: item.status === 'coming' ? 'coming' : 'live',
    order: typeof item.order === 'number' ? item.order : 0,
  }
}

function fallbackTopics() {
  return TOPICS.map(cloneTopic).sort(function (a, b) {
    return a.order - b.order
  })
}

function normalizeTopics(raw) {
  const items = raw && Array.isArray(raw.items) ? raw.items : []
  const known = {}
  items.forEach(function (item) {
    if (item && item.key) known[item.key] = item
  })
  const merged = TOPICS.map(function (item) {
    return cloneTopic(known[item.key] || item)
  })
  return merged.sort(function (a, b) {
    return a.order - b.order
  })
}

function topicLabel(key) {
  return TOPIC_LABELS[key] || key || ''
}

module.exports = {
  TOPICS: TOPICS,
  TOPIC_LABELS: TOPIC_LABELS,
  TOPIC_SHORTS: TOPIC_SHORTS,
  fallbackTopics: fallbackTopics,
  normalizeTopics: normalizeTopics,
  topicLabel: topicLabel,
}
