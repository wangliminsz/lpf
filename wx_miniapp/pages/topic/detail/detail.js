const api = require('../../../utils/api')
const topicsUtil = require('../../../utils/topics')

const ENTRIES = [
  { title: '出海资讯', desc: '每日政策、LPF 与融资动态', url: '/pages/news/list/list' },
  { title: '洞察', desc: '结构设计与合规边界长文', url: '/pages/insight/list/list' },
  { title: '资源导航', desc: '官方平台、获客渠道与工具', url: '/pages/resources/resources' },
  { title: '名词解释', desc: 'LPF、GP、AML 等术语速查', url: '/pages/glossary/glossary' },
]

Page({
  data: {
    key: '',
    loading: true,
    ordinal: '',
    topic: null,
    posts: [],
    entries: ENTRIES,
    openFaq: -1,
  },

  onLoad(options) {
    const key = (options && options.key) || 'hk_listing'
    let title = options && options.name ? decodeURIComponent(options.name) : ''
    if (!title) {
      topicsUtil.fallbackTopics().forEach(function (item) {
        if (item.key === key) title = item.name
      })
    }
    if (title) {
      wx.setNavigationBarTitle({ title: title })
    }
    this.setData({ key: key })
    this.load(key)
  },

  onPullDownRefresh() {
    this.load(this.data.key).then(function () {
      wx.stopPullDownRefresh()
    })
  },

  load(key) {
    const that = this
    this.setData({ loading: true })
    return Promise.all([
      api.fetchTopics(),
      api.fetchPosts().catch(function () {
        return []
      }),
    ]).then(function (result) {
      const topics = result[0]
      let topic = null
      topics.forEach(function (item) {
        if (item.key === key) topic = item
      })
      if (!topic) topic = topics[0] || null
      const allPosts = topic ? api.filterPostsByTopic(result[1], topic.key) : []
      const hasShowOnTopic = result[1].some(function (item) {
        return item.showOnTopic !== undefined
      })
      const posts = (hasShowOnTopic
        ? allPosts.filter(function (item) {
            return item.showOnTopic === true
          })
        : allPosts
      ).slice(0, 5)
      const order = topic && typeof topic.order === 'number' ? topic.order : 0
      that.setData({
        loading: false,
        topic: topic,
        posts: posts,
        ordinal: order < 10 ? '0' + order : String(order),
      })
      if (topic && topic.name) {
        wx.setNavigationBarTitle({ title: topic.name })
      }
    })
  },

  toggleFaq(e) {
    const index = Number(e.currentTarget.dataset.index)
    this.setData({ openFaq: this.data.openFaq === index ? -1 : index })
  },

  openPost(e) {
    wx.navigateTo({
      url: '/pages/insight/detail/detail?slug=' + encodeURIComponent(e.currentTarget.dataset.slug),
    })
  },

  goHome() {
    wx.switchTab({ url: '/pages/topic/list/list' })
  },

  goInsight() {
    wx.switchTab({ url: '/pages/insight/list/list' })
  },

  goContact() {
    wx.switchTab({ url: '/pages/contact/contact' })
  },

  goSelftest() {
    wx.navigateTo({ url: '/pages/selftest/selftest' })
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
    const topic = this.data.topic
    return {
      title: topic ? topic.name + ' · 融通出海' : '香港金融服务 · 融通出海',
      path: '/pages/topic/detail/detail?key=' + encodeURIComponent(this.data.key),
    }
  },

  onShareTimeline() {
    const topic = this.data.topic
    return { title: topic ? topic.name + ' · 融通出海' : '香港金融服务 · 融通出海' }
  },
})
