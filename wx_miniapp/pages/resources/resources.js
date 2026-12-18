const api = require('../../utils/api')

Page({
  data: {
    loading: true,
    error: '',
    groups: [],
    openIndex: 0,
  },

  onLoad() {
    const that = this
    api
      .fetchResources()
      .then(function (groups) {
        that.setData({ groups: groups, loading: false })
      })
      .catch(function () {
        that.setData({
          loading: false,
          error: '暂时无法加载资源列表，请检查网络或稍后重试。',
        })
      })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 })
    }
  },

  toggle(e) {
    const index = Number(e.currentTarget.dataset.index)
    this.setData({ openIndex: this.data.openIndex === index ? -1 : index })
  },

  copyUrl(e) {
    const url = e.currentTarget.dataset.url
    if (!url) return
    wx.setClipboardData({ data: url })
  },

  onShareAppMessage() {
    return { title: '出海资源导航 · 融通出海', path: '/pages/resources/resources' }
  },

  onShareTimeline() {
    return { title: '出海资源导航 · 融通出海' }
  },
})
