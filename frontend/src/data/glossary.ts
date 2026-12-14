export interface GlossaryTerm {
  term: string
  full: string
  desc: string
}

const T = {
  lpf: {
    term: 'LPF',
    full: '香港有限合伙基金 Limited Partnership Fund',
    desc: '2020 年 8 月《有限合伙条例》修订后落地的香港本地私募基金载体。须在香港公司注册处登记，由持牌投资经理管理，只可向特定对象募集，不得公开宣传。',
  },
  gp: {
    term: 'GP',
    full: '普通合伙人 General Partner',
    desc: '基金的管理与决策方，对基金债务承担无限责任。实践中通常由持牌投资经理旗下公司担任，负责投资决策与合规运营。',
  },
  lp: {
    term: 'LP',
    full: '有限合伙人 Limited Partner',
    desc: '基金的出资方，以认缴出资额为限承担责任，不参与日常管理。可以是企业、家族办公室或机构投资者。',
  },
  lpa: {
    term: 'LPA',
    full: '有限合伙协议 Limited Partnership Agreement',
    desc: '约定 GP 与 LP 权利义务的核心合同：出资节奏、管理费、分配顺序、投资范围、退出与违约条款都在这里。',
  },
  spv: {
    term: 'SPV',
    full: '特殊目的载体 Special Purpose Vehicle',
    desc: '为单一项目或资产单独设立的公司/合伙企业，用来隔离风险、单独持股或单独融资，避免与主业互相牵连。',
  },
  aml: {
    term: 'AML',
    full: '反洗钱 Anti-Money Laundering',
    desc: '识别客户身份、实际控制人、资金来源与交易目的，防止资金被用于洗钱或恐怖融资。香港受《打击洗钱及恐怖分子资金筹集条例》规管，基金与服务机构都须履行。',
  },
  kyc: {
    term: 'KYC',
    full: '了解你的客户 Know Your Customer',
    desc: 'AML 的前置动作：核实主体身份、股权与实际控制人、资金来源与用途。LP 与项目方在开户、认购、放款前都会被要求提供。',
  },
  privateVehicle: {
    term: '私募载体',
    full: 'Private Fund Vehicle',
    desc: '只能向特定对象（如专业投资者）募集、不得公开宣传或向公众发售的基金架构。LPF 属于此类。',
  },
  professionalInvestor: {
    term: '专业投资者',
    full: 'Professional Investor',
    desc: '香港《证券及期货条例》定义的投资者类别，资产或投资经验达到门槛后可豁免部分销售限制。LPF 的 LP 通常是专业投资者。',
  },
  custodian: {
    term: '托管',
    full: 'Custody',
    desc: '由独立第三方保管基金资产、按指令划付资金并核对账目，与 GP 的决策权分离，降低资金被挪用的风险。',
  },
  investmentManager: {
    term: '投资经理',
    full: 'Investment Manager',
    desc: '负责基金投资决策与组合管理的机构。在香港管理基金通常需持有第 9 类（提供资产管理）受规管活动牌照。',
  },
  dueDiligence: {
    term: '尽调',
    full: '尽职调查 Due Diligence',
    desc: '对项目或交易对手的财务、法务、业务与合规做核查，确认披露信息真实、风险可控，再决定是否投。',
  },
  equity: {
    term: '股权融资',
    full: 'Equity Financing',
    desc: '出让公司股份换取资金，投资方分享未来增长，也承担经营失败的风险；不需要按期还本付息。',
  },
  convertible: {
    term: '可转债',
    full: '可转换债券 Convertible Note / Bond',
    desc: '先按债权计息，约定条件（如下一轮估值、业绩里程碑）触发后转为股权。介于债与股之间，条款细节决定实际风险。',
  },
  mezzanine: {
    term: '夹层',
    full: '夹层融资 Mezzanine Financing',
    desc: '风险与收益介于优先债和普通股之间，常见形式为可转、优先股加回购或担保安排，常与银行债搭配使用。',
  },
  supplyChainFinance: {
    term: '供应链金融',
    full: 'Supply Chain Finance',
    desc: '依托真实贸易背景与应收账款，为核心企业上下游提供融资。看的是订单与回款，而不是抵押物。',
  },
  factoring: {
    term: '保理',
    full: '应收账款保理 Factoring',
    desc: '供应商把应收账款转让给保理方，提前拿到货款；保理方承担或保留追索权，取决于约定。',
  },
  preferredShare: {
    term: '优先股',
    full: 'Preferred Share',
    desc: '在分红和清算时顺序优先于普通股的股份，常附带回购、反稀释或否决权条款。',
  },
  closedOrder: {
    term: '封闭订单',
    full: 'Closed Order',
    desc: '已锁定买方、价格与交付条件的订单，回款路径相对确定，常被用作还款来源或融资依据。',
  },
  goingGlobal: {
    term: '出海',
    full: 'Going Global',
    desc: '中国企业向境外销售、设厂、并购或本地化运营。资金需求通常出现在备货、账期、本地建设与合规投入上。',
  },
  grossMargin: {
    term: '毛利',
    full: 'Gross Margin',
    desc: '收入减去直接成本后的差额，衡量产品本身赚不赚钱。毛利太薄的业务很难承受融资成本。',
  },
  guarantee: {
    term: '担保',
    full: 'Guarantee / Security',
    desc: '由第三方或资产为债务提供保障。注意：LPF 与本站服务均不提供担保、不承诺保本或固定收益。',
  },
  compliance: {
    term: '合规',
    full: 'Compliance',
    desc: '符合注册地及经营地的法律、税务、外汇与反洗钱要求。合规不是一次性动作，而是持续申报与留痕。',
  },
  principalPromise: {
    term: '保本承诺',
    full: 'Principal Guarantee Promise',
    desc: '承诺投资本金不受损失或给予固定回报。此类承诺在私募基金与借贷场景中属违规宣传，看到就应警惕。',
  },
  receivable: {
    term: '应收账款',
    full: 'Accounts Receivable',
    desc: '已交付但尚未收到的货款，是账期占用的主要来源，也是供应链金融与保理的底层资产。',
  },
  architectureTalk: {
    term: '架构初谈',
    full: 'Structure Discussion',
    desc: '在签约与收费之前，先判断“这件事该用哪种工具、条件是否具备、下一步做什么”的沟通，不构成委托或承诺。',
  },
} satisfies Record<string, GlossaryTerm>

export const glossary: Record<string, GlossaryTerm[]> = {
  hero: [T.goingGlobal, T.lpf, T.gp, T.lp, T.spv, T.aml, T.privateVehicle],
  lpf: [T.lpf, T.privateVehicle, T.professionalInvestor, T.gp, T.lp],
  audience: [T.goingGlobal, T.supplyChainFinance, T.grossMargin, T.lpf],
  tools: [T.equity, T.convertible, T.mezzanine, T.supplyChainFinance, T.factoring, T.lpf],
  process: [T.lpa, T.gp, T.lp, T.investmentManager, T.custodian, T.dueDiligence, T.kyc, T.aml],
  value: [T.grossMargin, T.closedOrder, T.receivable, T.convertible, T.guarantee],
  trust: [T.professionalInvestor, T.custodian, T.aml, T.compliance],
  article: [T.lpf, T.gp, T.lp, T.lpa, T.spv],
  risks: [T.principalPromise, T.guarantee, T.compliance, T.aml],
  'self-test': [T.grossMargin, T.receivable, T.guarantee, T.compliance, T.closedOrder],
  resources: [T.lpf, T.professionalInvestor, T.aml, T.compliance],
  about: [T.lpf, T.privateVehicle, T.architectureTalk],
  contact: [T.architectureTalk, T.dueDiligence, T.kyc],
}
