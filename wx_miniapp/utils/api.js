const config = require('./config')
const topicsUtil = require('./topics')

const CATEGORY_LABELS = {
  policy: '政策与监管',
  hk_fund: '香港 LPF 与基金',
  deals: '出海融资与交易',
  markets: '市场与资金',
  risk: '风险与合规',
}

const POST_CATEGORY_LABELS = {
  industry: '产业出海',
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
          topics: Array.from(
            new Set(
              doc.items.reduce(function (acc, item) {
                return acc.concat(Array.isArray(item.topics) ? item.topics : [])
              }, []),
            ),
          ),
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
  return request('/api/posts?limit=50&depth=0&sort=-publishedAt&where[status][equals]=published').then(
    function (data) {
      const docs = (data && data.docs) || []
      const list = docs.map(function (doc) {
        return {
          id: doc.id,
          title: doc.title || '',
          slug: doc.slug || '',
          excerpt: doc.excerpt || '',
          categoryLabel: POST_CATEGORY_LABELS[doc.category] || doc.category || '',
          category: doc.category || '',
          readingTime: doc.readingTime || '',
          publishedAt: formatDate(doc.publishedAt),
          author: doc.author || '',
          featured: Boolean(doc.featured),
          showOnTopic: doc.showOnTopic,
          topics: Array.isArray(doc.topics) ? doc.topics : [],
        }
      })
      list.sort(function (a, b) {
        if (a.featured !== b.featured) return a.featured ? -1 : 1
        if (a.publishedAt === b.publishedAt) return 0
        return a.publishedAt < b.publishedAt ? 1 : -1
      })
      return list
    },
  )
}

function fetchTopics() {
  return request('/api/globals/topics?depth=0')
    .then(function (data) {
      return topicsUtil.normalizeTopics(data)
    })
    .catch(function () {
      return topicsUtil.fallbackTopics()
    })
}

function filterByTopic(list, key) {
  if (!key) return list
  return list.filter(function (item) {
    return Array.isArray(item.topics) && item.topics.indexOf(key) !== -1
  })
}

function filterBriefsByTopic(briefs, key) {
  return filterByTopic(briefs || [], key)
}

function filterPostsByTopic(posts, key) {
  return filterByTopic(posts || [], key)
}

var CATEGORY_FILTER_PREFIX = 'cat:'

function filterPostsByCategory(posts, key) {
  if (!key) return posts || []
  return (posts || []).filter(function (item) {
    return item.category === key
  })
}

function filterPosts(posts, filter) {
  if (!filter) return posts || []
  if (filter.indexOf(CATEGORY_FILTER_PREFIX) === 0) {
    return filterPostsByCategory(posts, filter.slice(CATEGORY_FILTER_PREFIX.length))
  }
  return filterPostsByTopic(posts, filter)
}

var RICH_TAG_STYLES = {
  p: 'margin:0 0 14px;',
  h1: 'margin:34px 0 14px;',
  h2: 'margin:30px 0 12px;',
  h3: 'margin:24px 0 10px;',
  h4: 'margin:20px 0 8px;',
  blockquote:
    'margin:16px 0;padding:10px 16px;border-left:3px solid #c9a25c;background:rgba(201,162,92,0.08);',
  ul: 'margin:0 0 14px;padding-left:22px;',
  ol: 'margin:0 0 14px;padding-left:22px;',
  li: 'margin:0 0 8px;',
  img: 'max-width:100%;height:auto;display:block;margin:18px 0;',
}

// 小程序 rich-text 不支持 <picture>，降级为其中的 <img>
function unwrapPictures(html) {
  return String(html || '').replace(/<picture\b[^>]*>([\s\S]*?)<\/picture>/gi, function (m, inner) {
    var match = inner.match(/<img\b[^>]*>/i)
    return match ? match[0] : ''
  })
}

// rich-text 组件不受页面 WXSS 影响，只能把间距写进标签的内联样式
function spaceRichHtml(html) {
  var output = unwrapPictures(html)
  Object.keys(RICH_TAG_STYLES).forEach(function (tag) {
    var css = RICH_TAG_STYLES[tag]
    var pattern = new RegExp('<' + tag + '(\\s[^>]*)?>', 'gi')
    output = output.replace(pattern, function (tagMarkup, attrs) {
      var open = '<' + tag
      if (attrs) attrs = attrs.replace(/\/\s*$/, '').replace(/\s+$/, '')
      if (!attrs) return open + ' style="' + css + '">'
      if (/style\s*=/i.test(attrs)) {
        return (
          open +
          attrs.replace(/style\s*=\s*(["'])([\s\S]*?)\1/i, function (m, quote, existing) {
            return 'style=' + quote + css + existing + quote
          }) +
          '>'
        )
      }
      return open + attrs + ' style="' + css + '">'
    })
  })
  return output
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
    const references = (Array.isArray(doc.references) ? doc.references : [])
      .map(function (item) {
        return {
          label: String((item && item.label) || '').trim(),
          url: String((item && item.url) || '').trim(),
        }
      })
      .filter(function (item) {
        return item.label && /^https?:\/\//i.test(item.url)
      })
    return {
      slug: doc.slug || '',
      title: doc.title || '',
      excerpt: doc.excerpt || '',
      html: spaceRichHtml(doc.html),
      references: references,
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
  fetchTopics: fetchTopics,
  filterBriefsByTopic: filterBriefsByTopic,
  filterPostsByTopic: filterPostsByTopic,
  filterPosts: filterPosts,
  submitLead: submitLead,
  submitSelfTest: submitSelfTest,
  formatDate: formatDate,
  CATEGORY_LABELS: CATEGORY_LABELS,
}
