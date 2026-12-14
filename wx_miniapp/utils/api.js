const config = require('./config')

const CATEGORY_LABELS = {
  policy: '政策与监管',
  hk_fund: '香港 LPF 与基金',
  deals: '出海融资与交易',
  markets: '市场与资金',
  risk: '风险与合规',
}

const POST_CATEGORY_LABELS = {
  structure: '结构设计',
  finance: '融资工具',
  compliance: '合规边界',
  cases: '案例复盘',
  market: '市场观察',
}

function request(path, options) {
  const opts = options || {}
  return new Promise(function (resolve, reject) {
    wx.request({
      url: config.baseUrl + path,
      method: opts.method || 'GET',
      data: opts.data || undefined,
      header: { 'Content-Type': 'application/json' },
      timeout: 10000,
      success: function (res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else {
          reject(new Error('HTTP ' + res.statusCode))
        }
      },
      fail: function (err) {
        reject(err)
      },
    })
  })
}

function fetchBriefs() {
  return request(
    '/api/daily-briefs?limit=60&depth=0&sort=-date&where[status][equals]=published',
  ).then(function (data) {
    const docs = (data && data.docs) || []
    return docs
      .filter(function (doc) {
        return doc.date && doc.items && doc.items.length
      })
      .map(function (doc) {
        return {
          id: doc.id,
          date: doc.date,
          headline: doc.headline || '',
          lead: doc.lead || '',
          count: doc.items.length,
          categories: Array.from(
            new Set(
              doc.items.map(function (item) {
                return CATEGORY_LABELS[item.category] || item.category
              }),
            ),
          ).join(' / '),
        }
      })
  })
}

function fetchBrief(date) {
  return request(
    '/api/daily-briefs?limit=1&depth=0&where[date][equals]=' +
      encodeURIComponent(date) +
      '&where[status][equals]=published',
  ).then(function (data) {
    const docs = (data && data.docs) || []
    if (!docs.length) return null
    const doc = docs[0]
    const order = ['policy', 'hk_fund', 'deals', 'markets', 'risk']
    const groups = []
    order.forEach(function (key) {
      const items = (doc.items || []).filter(function (item) {
        return item.category === key
      })
      if (items.length) {
        groups.push({ key: key, label: CATEGORY_LABELS[key], items: items })
      }
    })
    return {
      date: doc.date,
      headline: doc.headline || '',
      lead: doc.lead || '',
      takeaway: doc.takeaway || '',
      riskNote: doc.riskNote || '',
      groups: groups,
    }
  })
}

function fetchPosts() {
  return request('/api/posts?limit=50&depth=0&sort=-featured,-publishedAt&where[status][equals]=published').then(
    function (data) {
      const docs = (data && data.docs) || []
      return docs.map(function (doc) {
        return {
          id: doc.id,
          title: doc.title || '',
          slug: doc.slug || '',
          excerpt: doc.excerpt || '',
          categoryLabel: POST_CATEGORY_LABELS[doc.category] || doc.category || '',
          readingTime: doc.readingTime || '',
          publishedAt: formatDate(doc.publishedAt),
          author: doc.author || '',
          featured: Boolean(doc.featured),
        }
      })
    },
  )
}

function fetchPost(slug) {
  return request(
    '/api/posts?limit=1&depth=0&where[slug][equals]=' +
      encodeURIComponent(slug) +
      '&where[status][equals]=published',
  ).then(function (data) {
    const docs = (data && data.docs) || []
    if (!docs.length) return null
    const doc = docs[0]
    return {
      slug: doc.slug || '',
      title: doc.title || '',
      excerpt: doc.excerpt || '',
      html: doc.html || '',
      categoryLabel: POST_CATEGORY_LABELS[doc.category] || doc.category || '',
      readingTime: doc.readingTime || '',
      publishedAt: formatDate(doc.publishedAt),
      author: doc.author || '',
      reviewer: doc.reviewer || '',
      tags: doc.tags || '',
    }
  })
}

function fetchResources() {
  return Promise.all([
    request('/api/globals/landing?depth=0'),
    request('/api/resources?limit=200&depth=0&sort=order'),
  ]).then(function (result) {
    const categories = (result[0] && result[0].resources && result[0].resources.categories) || []
    const docs = (result[1] && result[1].docs) || []
    return categories.map(function (category) {
      return {
        name: category.name,
        description: category.description || '',
        entries: docs
          .filter(function (item) {
            return item.category === category.name
          })
          .map(function (item) {
            return {
              title: item.title,
              url: item.url,
              description: item.description || '',
            }
          }),
      }
    })
  })
}

function submitLead(payload) {
  return request('/api/leads', { method: 'POST', data: payload })
}

function submitSelfTest(payload) {
  return request('/api/self-test-results', { method: 'POST', data: payload })
}

function formatDate(value) {
  if (!value) return ''
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!match) return String(value)
  return match[1] + '.' + match[2] + '.' + match[3]
}

module.exports = {
  fetchBriefs: fetchBriefs,
  fetchBrief: fetchBrief,
  fetchPosts: fetchPosts,
  fetchPost: fetchPost,
  fetchResources: fetchResources,
  submitLead: submitLead,
  submitSelfTest: submitSelfTest,
  formatDate: formatDate,
  CATEGORY_LABELS: CATEGORY_LABELS,
}
