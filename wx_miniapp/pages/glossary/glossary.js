const GROUPS = [
  {
    name: '结构与角色',
    terms: [
      { term: 'LPF', full: 'Limited Partnership Fund', desc: '香港有限合伙基金：2020 年实施的本地私募基金载体，须在公司注册处登记，由持牌投资经理管理，只可向特定对象募集。' },
      { term: 'GP', full: 'General Partner', desc: '普通合伙人，负责管理与决策，对基金债务承担无限责任，通常由持牌投资经理旗下公司担任。' },
      { term: 'LP', full: 'Limited Partner', desc: '有限合伙人，即出资方，以认缴出资额为限承担责任，不参与日常管理。' },
      { term: 'LPA', full: 'Limited Partnership Agreement', desc: '有限合伙协议：约定出资、管理费、分配顺序、投资范围、退出与违约的核心合同。' },
      { term: 'SPV', full: 'Special Purpose Vehicle', desc: '为单一项目或资产单独设立的公司/合伙企业，用于隔离风险、单独持股或融资。' },
      { term: '私募载体', full: 'Private Fund Vehicle', desc: '只能向特定对象（如专业投资者）募集、不得公开宣传的基金架构，LPF 属于此类。' },
      { term: '专业投资者', full: 'Professional Investor', desc: '香港《证券及期货条例》定义的一类投资者，资产或经验达门槛后可豁免部分销售限制。' },
    ],
  },
  {
    name: '融资工具',
    terms: [
      { term: '股权融资', full: 'Equity Financing', desc: '出让股份换资金，投资方分享增长也承担失败风险，不需要按期还本付息。' },
      { term: '可转债', full: 'Convertible Note', desc: '先按债计息，约定条件下转为股权，介于债与股之间，条款细节决定真实风险。' },
      { term: '夹层', full: 'Mezzanine Financing', desc: '风险与收益介于优先债和普通股之间，常见为可转、优先股加回购或担保安排。' },
      { term: '优先股', full: 'Preferred Share', desc: '分红与清算顺序优先于普通股，常附带回购、反稀释或否决权条款。' },
      { term: '封闭订单', full: 'Closed Order', desc: '已锁定买方、价格与交付条件的订单，回款路径较确定，常作为还款来源或融资依据。' },
      { term: '供应链金融', full: 'Supply Chain Finance', desc: '依托真实贸易与应收账款，为核心企业上下游融资，看订单与回款而非抵押物。' },
      { term: '保理', full: 'Factoring', desc: '供应商把应收账款转让给保理方提前拿货款，是否保留追索权取决于约定。' },
      { term: '维好协议', full: 'Keepwell Deed', desc: '中资境外债（常见美元债）的经典增信文件，一般由境内母公司出具，为境外 SPV / 子公司发债背书；协议通常写明它本身不是担保，但承诺维持发行人财务健康、具备偿债能力。' },
    ],
  },
  {
    name: '合规与监管',
    terms: [
      { term: 'AML', full: '反洗钱', desc: '识别客户身份、实际控制人、资金来源与交易目的，防止资金被用于洗钱或恐怖融资；香港受《打击洗钱及恐怖分子资金筹集条例》规管。' },
      { term: 'KYC', full: 'Know Your Customer', desc: 'AML 的前置动作：核实主体身份、股权与实际控制人、资金来源与用途。' },
      { term: '合规', full: 'Compliance', desc: '符合注册地及经营地的法律、税务、外汇与反洗钱要求，是持续申报与留痕，不是一次性动作。' },
      { term: '尽调', full: 'Due Diligence', desc: '对项目或交易对手的财务、法务、业务与合规核查，确认披露真实、风险可控。' },
      { term: '保本承诺', full: 'Principal Guarantee', desc: '承诺本金不受损失或给予固定回报，在私募基金与借贷场景中属违规宣传。' },
      { term: '担保', full: 'Guarantee / Security', desc: '由第三方或资产为债务提供保障。注意：LPF 与本站服务均不提供担保、不承诺保本或固定收益。' },
      { term: '托管', full: 'Custody', desc: '由独立第三方保管基金资产、按指令划付并核对账目，与 GP 决策权分离。' },
      { term: '投资经理', full: 'Investment Manager', desc: '负责基金投资决策与组合管理的机构，在香港通常需持有第 9 类受规管活动牌照。' },
    ],
  },
  {
    name: '经营与市场',
    terms: [
      { term: '应收账款', full: 'Accounts Receivable', desc: '已交付但未收到的货款，是账期占用的主要来源，也是保理与供应链金融的底层资产。' },
      { term: '毛利', full: 'Gross Margin', desc: '收入减直接成本后的差额，衡量产品本身赚不赚钱；毛利太薄难以承受融资成本。' },
      { term: '出海', full: 'Going Global', desc: '中国企业向境外销售、设厂、并购或本地化运营，资金需求多在备货、账期与本地合规投入。' },
      { term: '架构初谈', full: 'Structure Discussion', desc: '签约与收费之前，判断该用哪种工具、条件是否具备、下一步做什么的沟通，不构成委托或承诺。' },
    ],
  },
]

Page({
  data: {
    query: '',
    groups: GROUPS,
    filtered: GROUPS,
  },

  onInput(e) {
    const query = (e.detail.value || '').trim()
    const filtered = query
      ? GROUPS.map(function (group) {
          return {
            name: group.name,
            terms: group.terms.filter(function (item) {
              return (
                item.term.indexOf(query) >= 0 ||
                item.desc.indexOf(query) >= 0 ||
                item.full.toLowerCase().indexOf(query.toLowerCase()) >= 0
              )
            }),
          }
        }).filter(function (group) {
          return group.terms.length > 0
        })
      : GROUPS
    this.setData({ query: query, filtered: filtered })
  },

  onShareAppMessage() {
    return { title: '名词解释 · 融通出海', path: '/pages/glossary/glossary' }
  },

  onShareTimeline() {
    return { title: '名词解释 · 融通出海' }
  },
})
