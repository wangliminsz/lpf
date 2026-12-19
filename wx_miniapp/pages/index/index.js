const config = require('../../utils/config')
const api = require('../../utils/api')

Page({
  data: {
    brand: config.brand,
    slogan: config.slogan,
    posts: [],
    entries: [
      { title: '出海资讯', desc: '每日政策、LPF 与融资动态', url: '/pages/news/list/list' },
      { title: '洞察', desc: '结构设计与合规边界长文', url: '/pages/insight/list/list' },
      { title: '资源导航', desc: '官方平台、获客渠道与工具', url: '/pages/resources/resources' },
      { title: '名词解释', desc: 'LPF、GP、AML 等术语速查', url: '/pages/glossary/glossary' },
    ],
    tools: [
      { name: '股权 / 优先股', fit: '有增长、能接受稀释', note: '投资方共担风险，看的是退出与估值。' },
      { name: '可转债 / 夹层', fit: '过渡期、条款可谈', note: '先债后股，条款细节决定真实成本。' },
      { name: '供应链金融', fit: '有真实订单与回款', note: '看交易闭环，而不是抵押物。' },
      { name: 'LPF 基金载体', fit: '需要归集多方资金', note: '只向特定对象募集，须持牌机构管理。' },
    ],
    risks: [
      '不公开募资：不向不特定对象推介基金份额',
      '不代收资金：不设资金池、不做任何保本安排',
      '不承诺结果：不放款承诺、不承诺收益或上市',
      '不碰红线：自融、资金混用、短期资金投长期资产',
      '不越界：牌照、募资、放贷与税务由持牌方与律师判断',
    ],
  },

  onLoad() {
    const that = this
    api
      .fetchPosts()
      .then(function (posts) {
        const hasShowOnTopic = posts.some(function (item) {
          return item.showOnTopic !== undefined
        })
        const list = posts.filter(function (item) {
          const inTopic = (item.topics || []).indexOf('hk_fund') !== -1
          if (!inTopic) return false
          return hasShowOnTopic ? item.showOnTopic === true : true
        })
        const preferredSlug = 'lpf-can-help-going-global'
        const preferred = list.filter(function (item) {
          return item.slug === preferredSlug
        })
        const others = list.filter(function (item) {
          return item.slug !== preferredSlug
        })
        const finalPosts = hasShowOnTopic
          ? preferred.concat(others).slice(0, 3)
          : preferred.length
            ? preferred
            : others.slice(0, 3)
        that.setData({ posts: finalPosts })
      })
      .catch(function () {})
  },

  openPost(e) {
    wx.navigateTo({
      url: '/pages/insight/detail/detail?slug=' + encodeURIComponent(e.currentTarget.dataset.slug),
    })
  },

  goHome() {
    wx.switchTab({ url: '/pages/topic/list/list' })
  },

  goSelftest() {
    wx.navigateTo({ url: '/pages/selftest/selftest' })
  },

  goContact() {
    wx.switchTab({ url: '/pages/contact/contact' })
  },

  openAgreement() {
    wx.navigateTo({ url: '/pages/agreement/agreement' })
  },

  openPrivacy() {
    wx.navigateTo({ url: '/pages/privacy/privacy' })
  },

  goEntry(e) {
    const url = e.currentTarget.dataset.url
    if (
      url.indexOf('/pages/news') === 0 ||
      url.indexOf('/pages/insight') === 0 ||
      url.indexOf('/pages/resources') === 0
    ) {
      wx.switchTab({ url: url })
      return
    }
    wx.navigateTo({ url: url })
  },

  onShareAppMessage() {
    return {
      title: '香港 LPF 基金与私募 · 融通出海',
      path: '/pages/index/index',
    }
  },

  onShareTimeline() {
    return { title: '香港 LPF 基金与私募 · 融通出海' }
  },
})
