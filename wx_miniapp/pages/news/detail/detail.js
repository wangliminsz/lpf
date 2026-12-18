const api = require('../../../utils/api')

Page({
  data: {
    loading: true,
    missing: false,
    brief: null,
  },

  onLoad(options) {
    const date = options.date || ''
    if (!date) {
      this.setData({ loading: false, missing: true })
      return
    }
    const that = this
    api
      .fetchBrief(date)
      .then(function (brief) {
        that.setData({
          brief: brief,
          loading: false,
          missing: !brief,
        })
      })
      .catch(function () {
        that.setData({ loading: false, missing: true })
      })
  },

  copyLink(e) {
    const url = e.currentTarget.dataset.url
    if (!url) return
    wx.setClipboardData({ data: url })
  },

  onShareAppMessage() {
    const brief = this.data.brief
    return {
      title: brief ? brief.date + ' · ' + brief.headline : '出海资讯 · 融通出海',
      path: brief ? '/pages/news/detail/detail?date=' + brief.date : '/pages/news/list/list',
    }
  },

  onShareTimeline() {
    const brief = this.data.brief
    return {
      title: brief ? brief.date + ' · ' + brief.headline : '出海资讯 · 融通出海',
      query: brief ? 'date=' + brief.date : '',
    }
  },
})
