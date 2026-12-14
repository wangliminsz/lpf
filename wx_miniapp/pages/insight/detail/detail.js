const api = require('../../../utils/api')

Page({
  data: {
    loading: true,
    missing: false,
    post: null,
  },

  onLoad(options) {
    const slug = options.slug || ''
    if (!slug) {
      this.setData({ loading: false, missing: true })
      return
    }
    const that = this
    api
      .fetchPost(slug)
      .then(function (post) {
        that.setData({ post: post, loading: false, missing: !post })
        if (post && post.title) {
          wx.setNavigationBarTitle({ title: post.title })
        }
      })
      .catch(function () {
        that.setData({ loading: false, missing: true })
      })
  },

  goContact() {
    wx.switchTab({ url: '/pages/contact/contact' })
  },

  onShareAppMessage() {
    const post = this.data.post
    return {
      title: post ? post.title : '洞察 · 融通出海',
      path: post
        ? '/pages/insight/detail/detail?slug=' + encodeURIComponent(post.slug || '')
        : '/pages/insight/list/list',
    }
  },
})
