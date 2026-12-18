import { getPayload } from 'payload'

import config from '../payload.config'
import type { Landing } from './payload-types'

const landingData: Omit<Landing, 'id' | 'createdAt' | 'updatedAt'> = {
  brand: '融通出海',
  brandEn: 'GlobalLink from Hongkong',
  navLinks: [
    { label: 'LPF 入门', href: '#lpf' },
    { label: '出海场景', href: '#audience' },
    { label: '融资工具箱', href: '#tools' },
    { label: '运作流程', href: '#process' },
    { label: '风险红线', href: '#risks' },
    { label: '企业自测', href: '#self-test' },
      { label: '资源导航', href: '#resources' },
      { label: '洞察', href: '/insight.html' },
    { label: '出海资讯', href: '/news.html' },
  ],
  hero: {
    eyebrow: '中国企业出海 × 香港 LPF',
    title: '银行隔着一层，\n上市又太远',
    titleAccent: '中间这段资金，怎么接？',
    slogan: '昔有晋商「汇通天下」，今有香港「融通出海」。',
    subtitle:
      '香港有限合伙基金（LPF）自 2020 年实施，为私募资本提供本地有限合伙载体。它不是银行，不是放贷牌照，也不是低成本资金池；它可能用于组织愿意承担风险的股权、可转债、夹层及封闭项目资金。本站用实业老板听得懂的话，讲清它适合谁、怎么运作、钱从哪来、风险在哪里。',
    note: '不公开募集资金，不承诺保本或固定收益，不代收任何投资款。',
    primaryCta: { label: '先看：LPF 到底是什么', href: '#lpf' },
    secondaryCta: { label: '做一次：企业融资条件自测', href: '#self-test' },
    tertiaryCta: { label: '预约：架构初谈', href: '#contact' },
  },
  intro: {
    title: '什么是 LPF',
    paragraphs: [
      '香港 LPF，全称 Limited Partnership Fund，是根据香港《有限合伙基金条例》设立的私募基金载体，2020 年 8 月 31 日生效。',
      '它解决的不是「自动变出钱」，而是把有风险承受能力的资本，按照清晰的合伙协议、治理和风控规则，投向成长型项目。',
      '对于已经有真实订单、毛利、资产或回款，却在海外银行拿不到足够授信的企业，它是银行贷款与公开发行之间的一个补充选项。',
    ],
    facts: [
      { label: '制度依据', value: '《有限合伙基金条例》，2020-08-31 生效' },
      { label: '基本结构', value: 'GP + 至少一名 LP，有限合伙形式' },
      { label: '责任划分', value: 'GP 承担无限责任，LP 以出资为限' },
      { label: '必备安排', value: '香港注册地址、书面 LPA、反洗钱合规' },
      { label: '监管边界', value: '构成受规管资产管理时，或需 SFC 9 号牌' },
      { label: '它不是什么', value: '不是银行、放债人牌照或低成本资金池' },
    ],
  },
  audience: {
    title: '哪些企业可能需要它？',
    intro:
      '先看场景是否真实，再谈结构。符合左侧条件，才值得进入初筛；右侧情况，通常应先补经营、银行或担保结构。',
    fitTitle: '可能成立的情形',
    fit: [
      '制造企业准备海外建厂、设备投入或认证',
      '渠道企业需要备货、海外仓、本地团队',
      '项目公司需要垫资、履约保证金或阶段性过桥',
      '企业需要并购、重组或补足项目资本金',
      'SaaS、品牌、供应链等出海业务跨过盈亏线，扩张仍缺资本',
    ],
    cautionTitle: '通常应先解决的问题',
    caution: [
      '只有商业故事，没有订单和现金流',
      '想借短期钱投长期资产',
      '没有可验证的回款闭环',
      '要求「稳赚、高息、无条件放款」',
      '项目涉及自融、代持、资金混用或绕开监管',
    ],
  },
  tools: {
    title: '四种工具，先选对再谈结构',
    intro:
      'LPF 是组织专业资本的载体，不是替代所有融资方式的万能答案。先判断资金缺口属于哪一种，再决定工具与期限。',
    rows: [
      { name: '银行贷款', bestFor: '有抵押、流水、担保', feature: '成本相对低', question: '新出海主体常缺授信' },
      { name: '供应链融资', bestFor: '订单、应收、存货', feature: '绑定真实交易', question: '数据与货物控制' },
      { name: '可转债', bestFor: '短期估值难定', feature: '先债后股', question: '转股、稀释、偿付' },
      { name: '股权 / 夹层', bestFor: '成长扩张', feature: '共担风险', question: '退出、治理、期限' },
      { name: 'LPF 组织专业资本', bestFor: '需要合规合伙结构', feature: '私募载体，可承接多种工具', question: '募资、合规、尽调、管理' },
    ],
  },
  path: {
    title: '基本路径：先有项目，再设计结构',
    intro: '不是先注册一个 LPF 再到处找项目，而是先有可信项目、资金用途、还款或退出逻辑，再设计结构。',
    steps: [
      { title: '企业初筛', description: '行业、订单、现金流与资金用途，是否经得起追问。' },
      { title: '尽调', description: '财务、法律、业务与实控人背景，逐项核验。' },
      { title: '确定资金工具', description: '可转债、优先股、夹层、封闭订单或股权。' },
      { title: '合规架构', description: 'LPA、GP/LP、管理人、托管与 AML 安排。' },
      { title: '投资决策', description: '独立投委会决策，不被人脉与关系替代。' },
      { title: '资金监管', description: '按里程碑拨付，监管账户与回款控制。' },
      { title: '投后管理', description: '报表、巡检、预警与重大事项报告。' },
      { title: '退出', description: '回购、转让、上市或项目清算，事前写清。' },
    ],
    caveat: '人脉可以帮助安排沟通，但不能替代尽调、风控、独立决策和合规程序。',
  },
  value: {
    title: '这个站能帮你判断什么',
    intro: '先让企业看懂风险、条件和流程，再进入正式沟通。',
    items: [
      'LPF 与开曼基金、银行贷款、可转债的区别',
      '哪些出海场景可能成立',
      'GP、LP、管理人、托管、审计、律师各自做什么',
      '担保、资金监管、回款控制为什么重要',
      '哪些红线不能碰',
      '企业目前更适合银行、股权、可转债，还是暂缓',
    ],
  },
  article: {
    title: '银行隔着一层、上市又太远，香港 LPF 能帮出海企业吗？',
    subtitle: '镇站长文 · 建议按顺序阅读',
    outline: [
      '企业老板真正卡住的是什么',
      '银行为什么隔着一层',
      '上市为什么暂时不现实',
      'LPF 能装什么、不能装什么',
      '一笔产业资金的账：资金成本、管理费、尽调法务、托管审计、坏账、期限与退出',
      '什么项目值得',
      '什么项目会出事',
      '正确顺序',
      '结论',
    ],
    conclusion: 'LPF 不是把难融资的企业包装成能融资，而是让真实、可验证、可控制风险的成长项目，有机会接上专业资本。',
  },
  trust: {
    title: 'LPF 不把「有人脉」包装成「保证融资」',
    points: [
      { label: '产业视角', text: '关注订单、毛利、现金流、账期、本地追偿和真实落地。' },
      { label: '合规视角', text: '涉及资产管理、募资、放债、税务、外汇及资金路径时，由相应持牌机构和专业顾问判断。' },
      { label: '内容方式', text: '产业研究 + AI 辅助整理 + 专业复核，先承认不确定性。' },
    ],
    quote: '正规业务的第一步，是承认不确定性。',
  },
  risks: {
    title: '风险与红线',
    intro: '以下任何一条没有想清楚，都不应该急着谈结构。网站负责把风险讲明白，而不是把它藏起来。',
    items: [
      { title: '期限错配', description: '短期资金投长期资产，一笔坏账就可能触发兑付危机。' },
      { title: '跨境追偿', description: '主体与资产在境外，母公司及实控人担保能否执行必须逐案核验。' },
      { title: '自融与利益冲突', description: 'GP、项目方、LP 同圈左手倒右手，是严重的合规风险。' },
      { title: '资金池与挪用', description: '短借长用、混同账户、资金去向不可追溯，都会击穿结构。' },
      { title: '公开推介', description: '不得在境内向不特定对象募资或公开宣传基金份额。' },
      { title: '保本保收益', description: '任何形式的保本、固定收益承诺都不应出现在方案里。' },
      { title: '无牌资产管理', description: '构成受规管活动时，投资经理须取得相应牌照。' },
      { title: '放债合规', description: '经常性放贷须单独判断《放债人条例》的适用。' },
      { title: '外汇与税务', description: '跨境资金路径、税务居民与申报义务需专业设计。' },
      { title: '项目造假', description: '关联交易、账外负债与虚假订单，是尽调必须击穿的部分。' },
    ],
  },
  resources: {
    title: '出海资源导航',
    intro:
      '按十类整理：官方政策与办事平台、B2B 获客、跨境零售、调研工具、资讯社群、香港 LPF 与跨境融资、香港上市与资本市场、债券与供应链金融、家族信托与财富传承、香港保险与财富保障。只收录公开来源，标注用途与适用阶段。',
    note: '已收录 63 个公开来源，按十类分组；每条标注用途与适用阶段，复核后持续增补。',
    categories: [
      { name: '官方政策与办事平台', description: '商务部、境外投资备案、贸促会、信保、知识产权与技贸措施。' },
      { name: 'B2B 外贸获客', description: '综合 B2B、工业品、电子供应链与能源垂直平台。' },
      { name: '跨境零售与品牌', description: '亚马逊、TikTok Shop、Shopee、Lazada、独立站与引流。' },
      { name: '调研与情报工具', description: '海关与供应链数据、企业背调、行业报告与展会名录。' },
      { name: '资讯、社群与服务', description: '出海媒体、地方服务平台、支付、海外仓与合规服务商。' },
      { name: '香港 LPF 与跨境融资', description: '香港注册处、SFC、金管局、投资推广署与私募市场资讯来源。' },
      { name: '香港上市与资本市场', description: '港交所上市规则、披露易、境外上市备案与发行审核的官方入口。' },
      { name: '债券与供应链金融', description: '债券登记托管、债券通、银行间市场与供应链金融的官方与行业平台。' },
      { name: '家族信托与财富传承', description: '信托牌照、家族办公室政策、受托人行业组织与执业者名录。' },
      { name: '香港保险与财富保障', description: '保险监管、投诉调解、行业联会、强积金与中介资质查询。' },
    ],
  },
  about: {
    title: '关于与合作',
    paragraphs: [
      '这个站由产业侧与合规侧的人一起维护：前者看订单、算账和落地，后者看结构、牌照和边界。融通出海不承诺结果，只把判断依据讲清楚。',
      '内容团队：产业研究、AI 辅助整理、专业复核。涉及牌照、募资、放债、税务、外汇及收益安排的表述，上线前由相关持牌机构、香港律师和合规负责人逐句审核。',
    ],
    principles: [
      '不碰资金：不代收投资款、不做资金池、不提供任何形式的保本安排',
      '不夸大：不把介绍关系说成保证成交，不承诺放款或收益',
      '不越界：合规事项交给持牌机构和律师判断',
      '不公开募资：不向不特定对象推介基金份额',
    ],
    partners: ['商会、产业园区与出海服务机构', '香港律师、会计师与税务顾问', '持牌金融机构与家族办公室', '产业顾问与项目方'],
  },
  cta: {
    title: '先做自测，再约一次架构初谈',
    subtitle:
      '初谈只讨论问题、条件和下一步，不收款、不签约、不承诺结果。请勿在表单中上传证件、银行账户、合同或商业秘密。',
    buttonLabel: '提交预约',
  },
  footerColumns: [
    {
      title: '了解 LPF',
      links: [
        { label: 'LPF 入门', href: '#lpf' },
        { label: '融资工具箱', href: '#tools' },
        { label: '运作流程', href: '#process' },
      ],
    },
    {
      title: '风险与判断',
      links: [
        { label: '风险与红线', href: '#risks' },
        { label: '企业自测', href: '#self-test' },
        { label: '深度阅读', href: '#article' },
      ],
    },
    {
      title: '参与方式',
      links: [
        { label: '资源导航', href: '#resources' },
        { label: '关于与合作', href: '#about' },
        { label: '预约沟通', href: '#contact' },
      ],
    },
  ],
  footerNote:
    '本站内容仅用于制度科普、行业研究与一般信息说明，不构成法律、税务、投资、募资或放贷建议，也不构成对任何证券、基金份额或融资项目的要约、招揽或承诺。香港 LPF 是有限合伙基金注册载体，本身并非银行牌照、放债人牌照或 SFC 资产管理牌照。具体安排须由持牌机构、香港律师、税务及合规专业人士审核。',
}

const payload = await getPayload({ config })

const existingUsers = await payload.find({ collection: 'users', limit: 1 })

if (existingUsers.totalDocs === 0) {
  await payload.create({
    collection: 'users',
    data: {
      email: process.env.SEED_ADMIN_EMAIL ?? 'admin@rongtongchuhai.com',
      password: process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMe-2026!',
      name: '融通出海 管理员',
      role: 'admin',
    },
  })
  payload.logger.info('Created admin user admin@rongtongchuhai.com')
}

await payload.updateGlobal({
  slug: 'landing',
  data: landingData,
})

payload.logger.info('Seeded LPF landing page content')
process.exit(0)
