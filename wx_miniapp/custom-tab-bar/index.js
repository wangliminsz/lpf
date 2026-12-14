Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/index/index', text: '首页' },
      { pagePath: '/pages/news/list/list', text: '出海资讯' },
      { pagePath: '/pages/insight/list/list', text: '洞察' },
      { pagePath: '/pages/contact/contact', text: '预约沟通' },
    ],
  },

  methods: {
    switchTab(e) {
      const index = Number(e.currentTarget.dataset.index)
      const url = this.data.list[index].pagePath
      wx.switchTab({ url: url })
    },
  },
})
