const api = require('../../../utils/api')

function decodeEntities(text) {
  return String(text || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
}

function extractLinks(html) {
  const links = []
  const seen = {}
  const pattern = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi
  let match = pattern.exec(html || '')
  while (match) {
    const url = decodeEntities(match[1]).trim()
    const label = decodeEntities(String(match[2] || '').replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim()
    if (/^https?:\/\//i.test(url) && !seen[url]) {
      seen[url] = true
      links.push({ url: url, label: label || url })
    }
    match = pattern.exec(html || '')
  }
  return links
}

function stripTags(html) {
  return decodeEntities(String(html || '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function splitDisclaimer(chunk) {
  const source = String(chunk || '')
  const pattern = /<p[^>]*>\s*(?:<strong>)?\s*免责声明[\s\S]*?<\/p>/i
  const segments = []
  let rest = source
  let match = rest.match(pattern)
  while (match) {
    if (match.index > 0) {
      segments.push({ type: 'html', html: rest.slice(0, match.index) })
    }
    segments.push({ type: 'disclaimer', text: stripTags(match[0]) })
    rest = rest.slice(match.index + match[0].length)
    match = rest.match(pattern)
  }
  if (rest) segments.push({ type: 'html', html: rest })
  return segments
}

function splitCaptions(chunk) {
  const source = String(chunk || '')
  const pattern = /<p[^>]*>\s*(图[:：][\s\S]*?)<\/p>/gi
  const segments = []
  let rest = source
  let match = rest.match(pattern)
  while (match) {
    if (match.index > 0) {
      segments.push({ type: 'html', html: rest.slice(0, match.index) })
    }
    segments.push({ type: 'caption', text: stripTags(match[1]) })
    rest = rest.slice(match.index + match[0].length)
    match = rest.match(pattern)
  }
  if (rest) segments.push({ type: 'html', html: rest })
  return segments
}

function splitContent(html) {
  const source = String(html || '')
  const parts = []
  const images = []
  let seq = 0
  const addChunk = function (chunk) {
    splitDisclaimer(chunk).forEach(function (seg) {
      if (seg.type === 'disclaimer') {
        if (seg.text) parts.push({ key: 'c' + seq++, type: 'disclaimer', text: seg.text })
      } else if (seg.type === 'html' && seg.html.trim()) {
        splitCaptions(seg.html).forEach(function (cap) {
          if (cap.type === 'caption') {
            parts.push({ key: 'c' + seq++, type: 'caption', text: cap.text })
          } else if (cap.html.trim()) {
            parts.push({ key: 'c' + seq++, type: 'html', html: cap.html })
          }
        })
      }
    })
  }
  const pattern = /<img\b[^>]*>/gi
  let last = 0
  let match = pattern.exec(source)
  while (match) {
    if (match.index > last) {
      const chunk = source.slice(last, match.index)
      if (chunk.trim()) addChunk(chunk)
    }
    const srcMatch = match[0].match(/src=["']([^"']+)["']/i)
    const altMatch = match[0].match(/alt=["']([^"']*)["']/i)
    if (srcMatch) {
      const src = decodeEntities(srcMatch[1])
      parts.push({
        key: 'c' + seq++,
        type: 'image',
        src: src,
        alt: altMatch ? decodeEntities(altMatch[1]) : '',
      })
      images.push(src)
    }
    last = match.index + match[0].length
    match = pattern.exec(source)
  }
  if (last < source.length) {
    const tail = source.slice(last)
    if (tail.trim()) addChunk(tail)
  }
  return { parts: parts, images: images }
}

Page({
  data: {
    loading: true,
    missing: false,
    post: null,
    links: [],
    parts: [],
    imageUrls: [],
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
        const links = post
          ? post.references && post.references.length
            ? post.references
            : extractLinks(post.html)
          : []
        const content = splitContent(post ? post.html : '')
        that.setData({
          post: post,
          loading: false,
          missing: !post,
          links: links,
          parts: content.parts,
          imageUrls: content.images,
        })
        if (post && post.title) {
          wx.setNavigationBarTitle({ title: post.title })
        }
      })
      .catch(function () {
        that.setData({ loading: false, missing: true })
      })
  },

  previewImage(e) {
    const src = e.currentTarget.dataset.src
    if (!src) return
    wx.previewImage({
      current: src,
      urls: this.data.imageUrls.length ? this.data.imageUrls : [src],
    })
  },

  copyLink(e) {
    const url = e.currentTarget.dataset.url
    if (!url) return
    wx.setClipboardData({
      data: url,
      success() {
        wx.showToast({
          title: '链接已复制，请到浏览器粘贴打开',
          icon: 'none',
          duration: 2200,
        })
      },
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

  onShareTimeline() {
    const post = this.data.post
    return {
      title: post ? post.title : '洞察 · 融通出海',
      query: post ? 'slug=' + encodeURIComponent(post.slug || '') : '',
    }
  },
})
