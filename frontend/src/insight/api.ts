const CMS_URL = (import.meta.env.VITE_CMS_URL ?? '').replace(/\/+$/, '')

export interface PostReference {
  label: string
  url: string
}

export interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  category: string
  categoryLabel: string
  coverUrl: string
  html: string
  references: PostReference[]
  tags: string
  author: string
  reviewer: string
  readingTime: string
  publishedAt: string
  featured: boolean
}

export const CATEGORY_LABELS: Record<string, string> = {
  industry: '产业出海',
  structure: '结构设计',
  finance: '融资工具',
  compliance: '合规边界',
  cases: '案例复盘',
  market: '市场观察',
}

interface RawMedia {
  url?: string
  sizes?: Record<string, { url?: string }>
}

interface RawDoc {
  id: number
  title?: string
  slug?: string
  excerpt?: string
  category?: string
  cover?: RawMedia | number | null
  html?: string
  references?: Array<{ label?: string; url?: string }> | null
  tags?: string
  author?: string
  reviewer?: string
  readingTime?: string
  publishedAt?: string
  featured?: boolean
}

function mediaUrl(media: RawMedia | number | null | undefined): string {
  if (!media || typeof media === 'number') return ''
  const url = media.url ?? media.sizes?.medium?.url ?? ''
  return url ? (url.startsWith('http') ? url : `${CMS_URL}${url}`) : ''
}

function normalizeReferences(value: RawDoc['references']): PostReference[] {
  if (!Array.isArray(value)) return []
  return value
    .map((item) => ({
      label: String(item?.label ?? '').trim(),
      url: String(item?.url ?? '').trim(),
    }))
    .filter((item) => item.url.startsWith('http') && item.label)
}

function normalize(doc: RawDoc): Post {
  const category = String(doc.category ?? 'structure')
  return {
    id: doc.id,
    title: String(doc.title ?? ''),
    slug: String(doc.slug ?? ''),
    excerpt: String(doc.excerpt ?? ''),
    category,
    categoryLabel: CATEGORY_LABELS[category] ?? category,
    coverUrl: mediaUrl(doc.cover),
    html: String(doc.html ?? ''),
    references: normalizeReferences(doc.references),
    tags: String(doc.tags ?? ''),
    author: String(doc.author ?? ''),
    reviewer: String(doc.reviewer ?? ''),
    readingTime: String(doc.readingTime ?? ''),
    publishedAt: String(doc.publishedAt ?? ''),
    featured: Boolean(doc.featured),
  }
}

async function request(path: string): Promise<RawDoc[]> {
  if (!CMS_URL) return []
  const response = await fetch(`${CMS_URL}${path}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(6000),
  })
  if (!response.ok) throw new Error(`CMS ${response.status}`)
  const data = (await response.json()) as { docs?: RawDoc[] }
  return Array.isArray(data.docs) ? data.docs : []
}

export async function loadPosts(): Promise<Post[]> {
  try {
    const docs = await request(
      '/api/posts?limit=50&depth=1&sort=-publishedAt&where[status][equals]=published',
    )
    return docs
      .map(normalize)
      .filter((post) => post.slug && post.title)
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1
        return b.publishedAt.localeCompare(a.publishedAt)
      })
  } catch {
    return []
  }
}

export async function loadPost(slug: string): Promise<Post | null> {
  try {
    const docs = await request(
      `/api/posts?limit=1&depth=1&where[slug][equals]=${encodeURIComponent(slug)}&where[status][equals]=published`,
    )
    return docs.length ? normalize(docs[0]) : null
  } catch {
    return null
  }
}

export function formatDate(value: string): string {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/)
  return match ? `${match[1]}.${match[2]}.${match[3]}` : ''
}

export function estimateMinutes(html: string): string {
  const text = html.replace(/<[^>]+>/g, '')
  const minutes = Math.max(1, Math.round(text.length / 400))
  return `约 ${minutes} 分钟`
}
