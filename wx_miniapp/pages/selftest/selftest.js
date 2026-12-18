const api = require('../../utils/api')

const QUESTIONS = [
  {
    id: 'stage',
    label: '企业出海目前处于什么阶段？',
    options: [
      { label: '已落地，有本地收入', score: 2 },
      { label: '已落地，尚未起量', score: 1 },
      { label: '仍在规划', score: 0 },
    ],
  },
  {
    id: 'orders',
    label: '订单与回款情况如何？',
    options: [
      { label: '订单稳定，回款可验证', score: 2 },
      { label: '有订单，回款不稳定', score: 1 },
      { label: '只有意向或框架协议', score: 0 },
    ],
  },
  {
    id: 'margin',
    label: '主营业务的毛利率大致在哪个区间？',
    options: [
      { label: '25% 以上', score: 2 },
      { label: '10% – 25%', score: 1 },
      { label: '10% 以下', score: 0 },
    ],
  },
  {
    id: 'usage',
    label: '这笔资金主要用在哪里？',
    options: [
      { label: '备货、应收、订单周转', score: 2 },
      { label: '设备、认证、产能爬坡', score: 1 },
      { label: '长期资产或偿还旧债', score: 0 },
    ],
  },
  {
    id: 'tenor',
    label: '可以接受的资金期限是？',
    options: [
      { label: '与用途匹配，可接受 2–4 年', score: 2 },
      { label: '尚未确定', score: 1 },
      { label: '6 个月内必须回本', score: 0, blocker: true },
    ],
  },
  {
    id: 'collateral',
    label: '能提供哪些担保或控制抓手？',
    options: [
      { label: '母公司担保、应收质押或货物监管', score: 2 },
      { label: '有部分抓手，仍需设计', score: 1 },
      { label: '基本没有', score: 0 },
    ],
  },
  {
    id: 'cashcontrol',
    label: '回款账户是否可以监控？',
    options: [
      { label: '可以设监管账户，回款可控', score: 2 },
      { label: '部分可监控', score: 1 },
      { label: '不可控', score: 0 },
    ],
  },
  {
    id: 'equity',
    label: '能否接受股权或转股安排？',
    options: [
      { label: '可以谈股权或转股', score: 2 },
      { label: '视条件而定', score: 1 },
      { label: '完全不能接受稀释', score: 0 },
    ],
  },
  {
    id: 'dd',
    label: '是否愿意配合完整尽调？',
    options: [
      { label: '可提供完整资料', score: 2 },
      { label: '有保留，需先沟通', score: 1 },
      { label: '不愿配合', score: 0 },
    ],
  },
  {
    id: 'related',
    label: '是否存在关联负债或自融安排？',
    options: [
      { label: '没有关联负债与自融', score: 2 },
      { label: '少量关联往来，可以解释', score: 1 },
      { label: '存在自融或资金混用', score: 0, blocker: true },
    ],
  },
]

const RESULTS = {
  preferred: {
    title: '可以进入股权 / 可转债讨论',
    desc: '基础条件相对完整，真实交易与风险抓手都可验证。下一阶段是明确资金用途、期限与退出方式，做一次工具与结构匹配的初谈。',
    next: '建议准备：近 12 个月订单与回款明细、主要客户结构、拟投入项目测算、可提供的担保清单。',
  },
  supply: {
    title: '可以先研究订单或供应链结构',
    desc: '真实交易基础尚可，但期限、回款控制或担保仍有缺口。先用订单封闭、应收质押、货物监管等方式验证闭环，再评估是否需要基金结构。',
    next: '建议准备：订单合同与账期、库存与物流记录、回款路径说明、拟设监管账户的资金流。',
  },
  bank: {
    title: '优先补银行与经营现金流',
    desc: '当前更缺的是经营质量与可验证回款，而不是资本结构。先把订单、毛利与账期做扎实，再考虑外部资金，成本会更低。',
    next: '建议先做：梳理 12 个月现金流、改善账期与库存周转、补齐抵押或担保结构，再评估银行授信。',
  },
  stop: {
    title: '现阶段不建议推进',
    desc: '存在短期资金投长期资产、自融、无法核验回款等硬伤。这类结构即便勉强搭建，也会在第一次压力测试中出问题。',
    next: '建议先解决：经营与合规硬伤、关联方资金往来、可验证的收入与回款，再回来讨论。',
  },
}

Page({
  data: {
    questions: QUESTIONS,
    answers: {},
    answered: 0,
    submitted: false,
    score: 0,
    result: null,
    contact: '',
    sending: false,
    sendStatus: '',
    sendError: '',
    agreed: false,
  },

  choose(e) {
    const questionId = e.currentTarget.dataset.qid
    const optionIndex = Number(e.currentTarget.dataset.index)
    const answers = Object.assign({}, this.data.answers)
    answers[questionId] = optionIndex
    this.setData({
      answers: answers,
      answered: Object.keys(answers).length,
      submitted: false,
      result: null,
    })
  },

  submit() {
    if (this.data.answered < QUESTIONS.length) {
      wx.showToast({ title: '还有题目未回答', icon: 'none' })
      return
    }
    const answers = this.data.answers
    let total = 0
    let blocked = false
    QUESTIONS.forEach(function (question) {
      const index = answers[question.id]
      const option = question.options[index]
      if (!option) return
      total += option.score
      if (option.blocker) blocked = true
    })
    let key = 'stop'
    if (blocked) key = 'stop'
    else if (total >= 16) key = 'preferred'
    else if (total >= 11) key = 'supply'
    else if (total >= 6) key = 'bank'
    this.setData({
      submitted: true,
      score: total,
      result: Object.assign({ key: key }, RESULTS[key]),
    })
  },

  reset() {
    this.setData({
      answers: {},
      answered: 0,
      submitted: false,
      score: 0,
      result: null,
      contact: '',
      sendStatus: '',
      sendError: '',
      agreed: false,
    })
  },

  onContactInput(e) {
    this.setData({ contact: e.detail.value })
  },

  toggleAgree() {
    this.setData({ agreed: !this.data.agreed })
  },

  openAgreement() {
    wx.navigateTo({ url: '/pages/agreement/agreement' })
  },

  openPrivacy() {
    wx.navigateTo({ url: '/pages/privacy/privacy' })
  },

  sendResult() {
    if (this.data.sending) return
    if (!this.data.agreed) {
      this.setData({ sendError: '请先阅读并同意用户服务协议与隐私政策。' })
      return
    }
    const contact = (this.data.contact || '').trim()
    if (contact.length < 5) {
      this.setData({ sendError: '请填写邮箱或手机号，便于把解读发给你。' })
      return
    }
    const that = this
    const answers = this.data.answers
    const summary = QUESTIONS.map(function (question, index) {
      const option = question.options[answers[question.id]]
      const no = index + 1 < 10 ? '0' + (index + 1) : String(index + 1)
      return no + ' ' + (option ? option.label : '未作答')
    }).join('\n')

    this.setData({ sending: true, sendError: '', sendStatus: '' })
    api
      .submitSelfTest({
        contact: contact,
        score: this.data.score,
        verdict: this.data.result ? this.data.result.title : '',
        answers: summary,
        page: 'wx_miniapp',
      })
      .then(function () {
        that.setData({
          sending: false,
          contact: '',
          agreed: false,
          sendStatus: '已收到。融通出海会按初筛结论给你一份解读建议。',
        })
      })
      .catch(function () {
        that.setData({
          sending: false,
          sendError: '发送未成功，请稍后重试，或直接预约沟通。',
        })
      })
  },

  goContact() {
    wx.switchTab({ url: '/pages/contact/contact' })
  },

  onShareAppMessage() {
    return { title: '10 道题，先做一次出海融资初筛', path: '/pages/selftest/selftest' }
  },

  onShareTimeline() {
    return { title: '10 道题，先做一次出海融资初筛' }
  },
})
