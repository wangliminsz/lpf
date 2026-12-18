Page({
  data: {
    leaving: false,
  },

  enter() {
    if (this.data.leaving) return
    this.setData({ leaving: true })
    const app = getApp()
    if (app.globalData) app.globalData.coverSeen = true
    wx.switchTab({ url: '/pages/topic/list/list' })
  },

  onShareAppMessage() {
    return {
      title: '融通出海 · 香港金融服务与出海资讯',
      path: '/pages/topic/list/list',
    }
  },

  onShareTimeline() {
    return { title: '融通出海 · 香港金融服务与出海资讯' }
  },
})
