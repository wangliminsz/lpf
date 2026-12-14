const CMS_URL = (import.meta.env.VITE_CMS_URL ?? '').replace(/\/+$/, '')

export interface BriefItem {
  category: string
  title: string
  note: string
  source: string
  url: string
  published: string
}

export interface DailyBrief {
  id: number
  date: string
  headline: string
  lead: string
  items: BriefItem[]
  takeaway: string
  riskNote: string
}

export const CATEGORY_LABELS: Record<string, string> = {
  policy: '政策与监管',
  hk_fund: '香港 LPF 与基金',
  deals: '出海融资与交易',
  markets: '市场与资金',
  risk: '风险与合规',
}

const CATEGORY_ORDER = ['policy', 'hk_fund', 'deals', 'markets', 'risk']

export function groupItems(items: BriefItem[]): { key: string; label: string; items: BriefItem[] }[] {
  const groups: { key: string; label: string; items: BriefItem[] }[] = []
  for (const key of CATEGORY_ORDER) {
    const rows = items.filter((item) => item.category === key)
    if (rows.length) {
      groups.push({ key, label: CATEGORY_LABELS[key] ?? key, items: rows })
    }
  }
  const others = items.filter((item) => !CATEGORY_ORDER.includes(item.category))
  if (others.length) {
    groups.push({ key: 'other', label: '其他', items: others })
  }
  return groups
}

interface RawDoc {
  id: number
  date: string
  headline?: string
  lead?: string
  items?: Partial<BriefItem>[]
  takeaway?: string
  riskNote?: string
}

function normalize(doc: RawDoc): DailyBrief {
  return {
    id: doc.id,
    date: String(doc.date ?? ''),
    headline: String(doc.headline ?? ''),
    lead: String(doc.lead ?? ''),
    takeaway: String(doc.takeaway ?? ''),
    riskNote: String(doc.riskNote ?? ''),
    items: (doc.items ?? []).map((item) => ({
      category: String(item.category ?? ''),
      title: String(item.title ?? ''),
      note: String(item.note ?? ''),
      source: String(item.source ?? ''),
      url: String(item.url ?? ''),
      published: String(item.published ?? ''),
    })),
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

export async function loadBriefs(): Promise<DailyBrief[]> {
  try {
    const docs = await request(
      '/api/daily-briefs?limit=60&depth=0&sort=-date&where[status][equals]=published',
    )
    return docs.map(normalize).filter((brief) => brief.date && brief.items.length > 0)
  } catch {
    return []
  }
}

export async function loadBrief(date: string): Promise<DailyBrief | null> {
  try {
    const docs = await request(
      `/api/daily-briefs?limit=1&depth=0&where[date][equals]=${encodeURIComponent(date)}&where[status][equals]=published`,
    )
    return docs.length ? normalize(docs[0]) : null
  } catch {
    return null
  }
}

export function formatTime(iso: string): string {
  if (!iso) return ''
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/)
  return match ? `${match[2]}-${match[3]} ${match[4]}:${match[5]}` : ''
}

export function formatDate(date: string): string {
  const match = date.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  return match ? `${match[1]} 年 ${match[2]} 月 ${match[3]} 日` : date
}
