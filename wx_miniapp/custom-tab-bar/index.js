Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/topic/list/list', text: '首页' },
      { pagePath: '/pages/news/list/list', text: '资讯' },
      { pagePath: '/pages/insight/list/list', text: '洞察' },
      { pagePath: '/pages/resources/resources', text: '资源' },
      { pagePath: '/pages/contact/contact', text: '沟通' },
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
