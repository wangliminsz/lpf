const api = require('../../../utils/api')

Page({
  data: {
    loading: true,
    error: '',
    briefs: [],
    topics: [],
    activeTopic: '',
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
    return Promise.all([api.fetchBriefs(), api.fetchTopics()])
      .then(function (result) {
        that.allBriefs = result[0]
        that.setData({
          briefs: api.filterBriefsByTopic(result[0], that.data.activeTopic),
          topics: result[1],
          loading: false,
        })
      })
      .catch(function () {
        that.setData({
          loading: false,
          error: '暂时无法加载，请检查网络或稍后重试。',
        })
      })
  },

  selectTopic(e) {
    const key = e.currentTarget.dataset.key || ''
    this.setData({
      activeTopic: key,
      briefs: api.filterBriefsByTopic(this.allBriefs || [], key),
    })
  },

  openDetail(e) {
    wx.navigateTo({
      url: '/pages/news/detail/detail?date=' + e.currentTarget.dataset.date,
    })
  },

  onShareAppMessage() {
    return {
      title: '资讯 · 融通出海',
      path: '/pages/news/list/list',
    }
  },

  onShareTimeline() {
    return { title: '资讯 · 融通出海' }
  },
})
