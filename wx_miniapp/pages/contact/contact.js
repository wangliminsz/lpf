Page({
  data: {
    agreementChecked: false,
    privacyChecked: false,
    canContinue: false,
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 4 })
    }
  },

  syncState() {
    this.setData({
      canContinue: this.data.agreementChecked && this.data.privacyChecked,
    })
  },

  toggleAgreement() {
    this.setData({ agreementChecked: !this.data.agreementChecked }, this.syncState)
  },

  togglePrivacy() {
    this.setData({ privacyChecked: !this.data.privacyChecked }, this.syncState)
  },

  openAgreement() {
    wx.navigateTo({ url: '/pages/agreement/agreement' })
  },

  openPrivacy() {
    wx.navigateTo({ url: '/pages/privacy/privacy' })
  },

  goForm() {
    if (!this.data.canContinue) {
      wx.showToast({
        title: '请先勾选用户服务协议与隐私政策',
        icon: 'none',
        duration: 2000,
      })
      return
    }
    wx.setStorageSync('contactConsent', {
      version: '2026-12',
      agreedAt: Date.now(),
    })
    wx.navigateTo({ url: '/pages/contact/form' })
  },

  onShareAppMessage() {
    return { title: '预约一次架构初谈 · 融通出海', path: '/pages/contact/contact' }
  },

  onShareTimeline() {
    return { title: '预约一次架构初谈 · 融通出海' }
  },
})
