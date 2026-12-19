const api = require('../../../utils/api')
const topicsUtil = require('../../../utils/topics')

Page({
  data: {
    key: '',
    loading: true,
    topic: null,
    briefs: [],
    posts: [],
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
      api.fetchBriefs().catch(function () {
        return []
      }),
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
      const briefs = api.filterBriefsByTopic(result[1], key).slice(0, 5)
      const allPosts = api.filterPostsByTopic(result[2], key)
      const hasShowOnTopic = result[2].some(function (item) {
        return item.showOnTopic !== undefined
      })
      const posts = (hasShowOnTopic
        ? allPosts.filter(function (item) {
            return item.showOnTopic === true
          })
        : allPosts
      ).slice(0, 5)
      that.setData({
        loading: false,
        topic: topic,
        briefs: briefs,
        posts: posts,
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

  openBrief(e) {
    wx.navigateTo({
      url: '/pages/news/detail/detail?date=' + e.currentTarget.dataset.date,
    })
  },

  openPost(e) {
    wx.navigateTo({
      url: '/pages/insight/detail/detail?slug=' + encodeURIComponent(e.currentTarget.dataset.slug),
    })
  },

  goHome() {
    wx.switchTab({ url: '/pages/topic/list/list' })
  },

  goNews() {
    wx.switchTab({ url: '/pages/news/list/list' })
  },

  goInsight() {
    wx.switchTab({ url: '/pages/insight/list/list' })
  },

  goContact() {
    wx.switchTab({ url: '/pages/contact/contact' })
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
