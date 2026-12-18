const api = require('../../../utils/api')

Page({
  data: {
    loading: true,
    posts: [],
    topics: [],
    activeTopic: '',
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
    this.load()
  },

  onPullDownRefresh() {
    this.load().then(function () {
      wx.stopPullDownRefresh()
    })
  },

  load() {
    const that = this
    this.setData({ loading: true })
    return Promise.all([api.fetchPosts(), api.fetchTopics()])
      .then(function (result) {
        that.allPosts = result[0]
        that.setData({
          posts: api.filterPostsByTopic(result[0], that.data.activeTopic),
          topics: result[1],
          loading: false,
        })
      })
      .catch(function () {
        that.setData({ posts: [], loading: false })
      })
  },

  selectTopic(e) {
    const key = e.currentTarget.dataset.key || ''
    this.setData({
      activeTopic: key,
      posts: api.filterPostsByTopic(this.allPosts || [], key),
    })
  },

  openDetail(e) {
    wx.navigateTo({
      url: '/pages/insight/detail/detail?slug=' + encodeURIComponent(e.currentTarget.dataset.slug),
    })
  },

  onShareAppMessage() {
    return { title: '洞察 · 融通出海', path: '/pages/insight/list/list' }
  },

  onShareTimeline() {
    return { title: '洞察 · 融通出海' }
  },
})
