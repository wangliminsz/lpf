const api = require('../../../utils/api')

Page({
  data: {
    loading: true,
    posts: [],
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
    return api
      .fetchPosts()
      .then(function (posts) {
        that.setData({ posts: posts, loading: false })
      })
      .catch(function () {
        that.setData({ posts: [], loading: false })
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
})
