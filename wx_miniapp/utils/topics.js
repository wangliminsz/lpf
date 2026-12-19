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
    basics: {
      eyebrow: '上市入门',
      title: '上市是融资，也是治理与披露的长期约定',
      lead:
        '改制、重组、尽调、递表、聆讯、发行与上市后的持续责任，环环相扣。先把路径与门槛看清楚，再决定要不要走。',
      cardTitle: '三条边界',
      points: [
        {
          title: '不是所有企业都适合',
          desc: '需要可验证的经营记录、规范的财务与治理，并符合主板、GEM 或 18A/18C 等通道的具体条件。',
        },
        {
          title: '不是中介包办',
          desc: '保荐人与中介团队负责核查与申报，但业务真实性、内控与信息披露责任最终在企业。',
        },
        {
          title: '不是上市就结束',
          desc: '持续披露、关联交易、股份禁售与再融资规则，会长期约束公司治理。',
        },
      ],
    },
    toolbox: {
      eyebrow: '路径工具箱',
      title: '四种通道，对应四种企业',
      items: [
        {
          name: '主板',
          fit: '规模与盈利成熟、治理规范',
          note: '盈利测试、市值/收入测试等财务门槛更高，适合有稳定经营记录的企业。',
        },
        {
          name: 'GEM',
          fit: '成长型企业、规模较小',
          note: '门槛低于主板，但流动性与投资者结构不同，需评估后续融资能力。',
        },
        {
          name: '18A 生物科技',
          fit: '未盈利生物科技公司',
          note: '以研发管线与市值等条件替代盈利要求，披露与合规成本更高。',
        },
        {
          name: '18C 特专科技',
          fit: '特专科技领域的未商业化公司',
          note: '按已商业化与未商业化分层设定市值与研发投入要求。',
        },
      ],
    },
    risksTitle: '上市前先排除这些误区',
    risks: [
      '不做包装：财务与业务数据必须可核查，历史沿革与关联方要提前梳理。',
      '不承诺结果：能否通过聆讯、发行定价与认购情况由市场与监管决定。',
      '不忽视成本：保荐、法律、审计、印刷与上市后合规都是持续支出。',
      '不越界：保荐、承销、审计与法律意见须由持牌机构与专业人士出具。',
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
    tagline: '围绕真实交易与现金流，理解债务资金的成本与边界',
    summary: [
      '债券与供应链金融解决的是有真实订单、应收或资产的企业在扩张期的流动性问题：前者面向公开或定向的债务融资，后者围绕贸易链条上的应收、存货与预付。',
      '债务资金最怕期限错配与贸易造假，本板块重点讲清钱从哪来、怎么还、还不上怎么办。',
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
    basics: {
      eyebrow: '债务融资入门',
      title: '钱从哪来，怎么还，还不上怎么办',
      lead:
        '债务资金解决的是有真实交易与现金流企业的流动性需求。判断一笔融资是否成立，核心不是抵押物多少，而是还款来源是否清晰、期限是否匹配。',
      cardTitle: '三条边界',
      points: [
        {
          title: '不是无成本的免费钱',
          desc: '利率、费用、担保与契约条款共同决定真实成本，期限越长约束越多。',
        },
        {
          title: '不是长期资金',
          desc: '用短期负债投长期资产，一旦周转放慢就会形成期限错配。',
        },
        {
          title: '不是只看主体信用',
          desc: '供应链金融要能印证真实贸易背景与回款闭环，而不是只看抵押物。',
        },
      ],
    },
    toolbox: {
      eyebrow: '工具工具箱',
      title: '四种工具，对应四种现金流',
      items: [
        {
          name: '流动资金贷款',
          fit: '经营稳定、有担保或抵押',
          note: '成本相对低，但对主体资质、用途与还款来源审查严格。',
        },
        {
          name: '应收账款保理',
          fit: '核心企业信用可传导',
          note: '看贸易真实性与付款确认，折扣与追索安排决定实际成本。',
        },
        {
          name: '供应链票据',
          fit: '链条上有强势核心企业',
          note: '依赖核心企业信用与票据流转，需关注承兑风险与贴现成本。',
        },
        {
          name: '境外债券 / 定向债',
          fit: '规模较大、需要中长期资金',
          note: '涉及发行架构、评级、契约与跨境资金安排，门槛与披露要求更高。',
        },
      ],
    },
    risksTitle: '债务融资不能做的事',
    risks: [
      '不虚构贸易：订单、发票、物流与回款必须能相互印证。',
      '不资金空转：融资款应按约定用途使用，不进入无关领域。',
      '不短债长投：期限错配是现金流断裂最常见的原因。',
      '不越界：发行、承销、放贷与担保须由持牌机构依法开展。',
    ],
    disclaimer:
      '本板块内容仅用于债务融资工具与供应链金融的科普，不构成证券发行、放贷、担保、投资或法律建议，也不构成任何融资承诺。',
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
    basics: {
      eyebrow: '跨境入门',
      title: '结构服务于业务，而不是反过来',
      lead:
        '卖给谁、怎么交付、钱怎么收、成本怎么付、利润留在哪里，决定了主体选择、股权与协议安排、税务居民身份与外汇路径。',
      cardTitle: '三条边界',
      points: [
        {
          title: '不是先搭架构再找业务',
          desc: '没有真实订单与回款的架构，只会增加合规成本与维护负担。',
        },
        {
          title: '不是一层公司解决所有问题',
          desc: '控股、经营、知识产权与资金安排通常分层设置，各有对应的合规要求。',
        },
        {
          title: '不是税务筹划的万能钥匙',
          desc: '居民身份、常设机构与转让定价都要按实际经营判断。',
        },
      ],
    },
    toolbox: {
      eyebrow: '落地工具箱',
      title: '四件事，决定架构怎么搭',
      items: [
        {
          name: '主体与股权',
          fit: '要明确控制权与后续融资',
          note: '境内运营主体、境外控股主体与创始团队持股路径要一起设计。',
        },
        {
          name: '资金与外汇',
          fit: '有跨境收付与回流需求',
          note: '经常项目与资本项目路径不同，资金回流要提前确认合规口径。',
        },
        {
          name: '税务与居民身份',
          fit: '利润需要留在境外',
          note: '关注税收协定、常设机构与转让定价，避免双重征税与补税风险。',
        },
        {
          name: '本地合规',
          fit: '在目标市场实际经营',
          note: '牌照、数据、用工与消费者保护按当地要求逐项落实。',
        },
      ],
    },
    risksTitle: '跨境架构的红线',
    risks: [
      '不做虚假贸易：跨境收付必须有真实交易背景与完整单据。',
      '不靠空壳规避监管：实际控制与受益所有人信息要如实申报。',
      '不忽视实质经营：没有人员与业务的架构在银行尽调中很难通过。',
      '不越界：法律、税务与外汇安排须由当地专业顾问判断。',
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
    basics: {
      eyebrow: '信托入门',
      title: '把控制权、受益权与传承安排分开设计',
      lead:
        '谁设、谁管、谁受益、什么条件下分配，都要在设立时写清楚。条款写得越具体，后续执行越少争议。',
      cardTitle: '三条边界',
      points: [
        {
          title: '不是避税工具',
          desc: '税务结果取决于设立地法律、资产类型与设立时的真实意图。',
        },
        {
          title: '不是万能隔离墙',
          desc: '设立时已存在的债务与欺诈性转移，仍可能被债权人挑战。',
        },
        {
          title: '不是放弃控制',
          desc: '可通过保护人、投资顾问与分配条款保留合理安排。',
        },
      ],
    },
    toolbox: {
      eyebrow: '结构工具箱',
      title: '四类角色，各司其职',
      items: [
        {
          name: '委托人',
          fit: '希望安排跨代传承',
          note: '确定信托目的、注入资产与分配意愿，是整个安排的起点。',
        },
        {
          name: '受托人',
          fit: '需要长期持有与管理资产',
          note: '多为持牌信托公司，按信托契约履行管理义务并承担受托责任。',
        },
        {
          name: '受益人',
          fit: '需要按条件获得分配',
          note: '分配条件、比例与时间表应写成可执行的条款。',
        },
        {
          name: '保护人 / 顾问',
          fit: '希望保留一定监督权',
          note: '可监督受托人、否决重大事项，但不干预日常管理。',
        },
      ],
    },
    risksTitle: '设立前要排除的误区',
    risks: [
      '不临事设立：在债务或纠纷出现后转移资产，隔离效果很可能不被认可。',
      '不写模糊条款：分配条件、受益比例与变更机制必须可执行。',
      '不忽视资产类型：不同司法辖区的资产与税务处理差异很大。',
      '不越界：信托设立与资产管理须由持牌受托人与专业顾问办理。',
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
    basics: {
      eyebrow: '保障入门',
      title: '先看风险缺口，再看产品与条款',
      lead:
        '保险是保障工具，不是收益承诺。先明确家庭与企业真正需要转移的风险，再讨论产品类型、币种、缴费期与持有期限。',
      cardTitle: '三条边界',
      points: [
        {
          title: '不是理财产品',
          desc: '分红与演示收益通常包含非保证部分，实际结果取决于投资表现。',
        },
        {
          title: '不是买了就够',
          desc: '保额、免赔、等待期与除外责任，决定理赔时能否真正用上。',
        },
        {
          title: '不是跨境随便买',
          desc: '投保须通过持牌中介，并在符合规定的环境下完成。',
        },
      ],
    },
    toolbox: {
      eyebrow: '配置工具箱',
      title: '四类需求，对应四类保障',
      items: [
        {
          name: '寿险与储蓄',
          fit: '家庭责任与长期资金安排',
          note: '关注保证与非保证部分的比例，以及长期持有的成本。',
        },
        {
          name: '重疾与医疗',
          fit: '大额医疗支出风险',
          note: '看保障范围、等待期、续保条件与理赔定义。',
        },
        {
          name: '意外与伤残',
          fit: '突发事故导致收入中断',
          note: '保额应与家庭负债和收入缺口匹配。',
        },
        {
          name: '企业险与责任险',
          fit: '经营责任与员工风险',
          note: '按行业风险与合同责任逐项确认保障范围。',
        },
      ],
    },
    risksTitle: '投保前先排除这些误区',
    risks: [
      '不把演示收益当承诺：非保证部分可能高于也可能低于演示。',
      '不隐瞒健康信息：未如实告知可能影响后续理赔。',
      '不盲目比较价格：条款、除外责任与服务差异比保费更重要。',
      '不越界：投保与理赔须通过持牌保险中介及保险公司办理。',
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

function stringList(value) {
  if (!Array.isArray(value)) return []
  return value
    .map(function (entry) {
      return typeof entry === 'string' ? entry.trim() : ''
    })
    .filter(function (entry) {
      return Boolean(entry)
    })
}

function cloneBasics(value, fallback) {
  const source = value || {}
  const base = fallback || {}
  return {
    eyebrow: source.eyebrow || base.eyebrow || '',
    title: source.title || base.title || '',
    lead: source.lead || base.lead || '',
    cardTitle: source.cardTitle || base.cardTitle || '三条边界',
    points: (Array.isArray(source.points) && source.points.length
      ? source.points
      : Array.isArray(base.points)
        ? base.points
        : []
    ).map(function (point) {
      return {
        title: point.title || '',
        desc: point.desc || point.note || '',
      }
    }),
  }
}

function cloneToolbox(value, fallback) {
  const source = value || {}
  const base = fallback || {}
  return {
    eyebrow: source.eyebrow || base.eyebrow || '工具箱',
    title: source.title || base.title || '',
    items: (Array.isArray(source.items) && source.items.length
      ? source.items
      : Array.isArray(base.items)
        ? base.items
        : []
    ).map(function (entry) {
      return {
        name: entry.name || '',
        fit: entry.fit || '',
        note: entry.note || '',
      }
    }),
  }
}

function cloneTopic(item, base) {
  const source = item || {}
  const defaults = base || source
  const summary = stringList(source.summary)
  return {
    key: source.key,
    name: source.name || defaults.name || TOPIC_LABELS[source.key] || source.key,
    short: source.short || defaults.short || TOPIC_SHORTS[source.key] || source.name || source.key,
    tagline: source.tagline || defaults.tagline || '',
    summary: summary.length ? summary : stringList(defaults.summary),
    faqs: (Array.isArray(source.faqs) && source.faqs.length ? source.faqs : defaults.faqs || []).map(
      function (faq) {
        return {
          question: faq.question || faq.q || '',
          answer: faq.answer || faq.a || '',
        }
      },
    ),
    basics: cloneBasics(source.basics, defaults.basics),
    toolbox: cloneToolbox(source.toolbox, defaults.toolbox),
    risksTitle: source.risksTitle || defaults.risksTitle || '风险与红线',
    risks: stringList(source.risks).length
      ? stringList(source.risks)
      : stringList(defaults.risks),
    disclaimer: source.disclaimer || defaults.disclaimer || '',
    status: source.status === 'coming' ? 'coming' : 'live',
    order: typeof source.order === 'number' ? source.order : defaults.order || 0,
  }
}

function fallbackTopics() {
  return TOPICS.map(function (item) {
    return cloneTopic(item)
  }).sort(function (a, b) {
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
    return cloneTopic(known[item.key] || item, item)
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
