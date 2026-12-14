const api = require('../../../utils/api')

Page({
  data: {
    loading: true,
    error: '',
    briefs: [],
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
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
    this.setData({ loading: true, error: '' })
    return api
      .fetchBriefs()
      .then(function (briefs) {
        that.setData({ briefs: briefs, loading: false })
      })
      .catch(function () {
        that.setData({
          loading: false,
          error: '暂时无法加载，请检查网络或稍后重试。',
        })
      })
  },

  openDetail(e) {
    wx.navigateTo({
      url: '/pages/news/detail/detail?date=' + e.currentTarget.dataset.date,
    })
  },

  onShareAppMessage() {
    return {
      title: '出海资讯 · 融通出海',
      path: '/pages/news/list/list',
    }
  },
})
