const api = require('../../utils/api')

Page({
  data: {
    form: {
      name: '',
      company: '',
      role: '',
      contact: '',
      region: '',
      project: '',
      message: '',
    },
    needIndex: 0,
    needOptions: ['架构初谈', '自测结果解读', '资源与内容合作', '其他'],
    orderIndex: 0,
    orderOptions: ['已有稳定订单', '有订单，尚未放量', '暂无订单，准备中'],
    errors: {},
    submitting: false,
    status: '',
    statusOk: false,
  },

  onLoad() {
    const consent = wx.getStorageSync('contactConsent')
    if (!consent) {
      wx.switchTab({ url: '/pages/contact/contact' })
    }
  },

  openAgreement() {
    wx.navigateTo({ url: '/pages/agreement/agreement' })
  },

  openPrivacy() {
    wx.navigateTo({ url: '/pages/privacy/privacy' })
  },

  onField(e) {
    const field = e.currentTarget.dataset.field
    const form = Object.assign({}, this.data.form)
    form[field] = e.detail.value
    this.setData({ form: form })
  },

  onNeedChange(e) {
    this.setData({ needIndex: Number(e.detail.value) })
  },

  onOrderChange(e) {
    this.setData({ orderIndex: Number(e.detail.value) })
  },

  validate() {
    const form = this.data.form
    const errors = {}
    if (form.name.trim().length < 2) errors.name = '请填写姓名。'
    if (form.company.trim().length < 2) errors.company = '请填写公司名称。'
    if (form.contact.trim().length < 5) errors.contact = '请填写邮箱或手机号，便于回复。'
    if (form.project.trim().length < 6) errors.project = '请用一句话说明项目与资金用途。'
    this.setData({ errors: errors })
    return Object.keys(errors).length === 0
  },

  submit() {
    if (this.data.submitting) return
    if (!wx.getStorageSync('contactConsent')) {
      wx.showToast({ title: '请先阅读并同意用户服务协议与隐私政策', icon: 'none' })
      wx.switchTab({ url: '/pages/contact/contact' })
      return
    }
    if (!this.validate()) return

    const that = this
    const form = this.data.form
    this.setData({ submitting: true, status: '', statusOk: false })
    api
      .submitLead({
        name: form.name.trim(),
        company: form.company.trim(),
        role: form.role.trim(),
        contact: form.contact.trim(),
        region: form.region.trim(),
        needType: this.data.needOptions[this.data.needIndex],
        project: form.project.trim(),
        hasOrders: this.data.orderOptions[this.data.orderIndex],
        message: form.message.trim(),
      })
      .then(function () {
        that.setData({
          submitting: false,
          statusOk: true,
          status: '已收到。融通出海会判断是否适合进入初谈；提交信息不等于接受委托，也不构成融资承诺。',
          form: { name: '', company: '', role: '', contact: '', region: '', project: '', message: '' },
          errors: {},
        })
      })
      .catch(function () {
        that.setData({
          submitting: false,
          statusOk: false,
          status: '提交未成功，请稍后重试，或邮件联系 tprice@163.com。',
        })
      })
  },

  onShareAppMessage() {
    return { title: '预约一次架构初谈 · 融通出海', path: '/pages/contact/contact' }
  },

  onShareTimeline() {
    return { title: '预约一次架构初谈 · 融通出海' }
  },
})
