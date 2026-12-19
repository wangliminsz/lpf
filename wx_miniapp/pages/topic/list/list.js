const api = require('../../../utils/api')

Page({
  data: {
    loading: true,
    topics: [],
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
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
    return api.fetchTopics().then(function (topics) {
      const list = topics.map(function (item) {
        const isSpecial = item.key === 'hk_fund'
        return {
          key: item.key,
          name: item.name,
          tagline: item.tagline,
          status: item.status,
          isSpecial: isSpecial,
          badge: isSpecial ? '专题' : item.status === 'coming' ? '即将开放' : '',
        }
      })
      that.setData({ topics: list, loading: false })
    })
  },

  goCover() {
    wx.navigateTo({ url: '/pages/cover/cover' })
  },

  openTopic(e) {
    const key = e.currentTarget.dataset.key
    if (key === 'hk_fund') {
      wx.navigateTo({ url: '/pages/index/index' })
      return
    }
    const name = e.currentTarget.dataset.name || ''
    wx.navigateTo({
      url:
        '/pages/topic/detail/detail?key=' +
        encodeURIComponent(key) +
        '&name=' +
        encodeURIComponent(name),
    })
  },

  onShareAppMessage() {
    return { title: '融通出海 · 企业出海与香港资本连接', path: '/pages/topic/list/list' }
  },

  onShareTimeline() {
    return { title: '融通出海 · 企业出海与香港资本连接' }
  },
})
