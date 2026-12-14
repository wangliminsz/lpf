import { fallbackContent } from '../data/fallback'
import type { LandingContent, ResourceItem } from '../types/content'

const CMS_URL = (import.meta.env.VITE_CMS_URL ?? '').replace(/\/+$/, '')

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function pickString(source: Record<string, unknown>, key: string, fallback: string): string {
  const value = source[key]
  return typeof value === 'string' && value.trim().length > 0 ? value : fallback
}

function record(value: unknown): Record<string, unknown> {
  return isRecord(value) ? value : {}
}

function stringList(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) {
    return fallback
  }
  const list = value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
  return list.length > 0 ? list : fallback
}

function mergeLink(value: unknown, fallback: { label: string; href: string }) {
  const source = record(value)
  return {
    label: pickString(source, 'label', fallback.label),
    href: pickString(source, 'href', fallback.href),
  }
}

function mergeLanding(raw: unknown): LandingContent {
  if (!isRecord(raw)) {
    return fallbackContent
  }

  const base = fallbackContent
  const hero = record(raw.hero)
  const intro = record(raw.intro)
  const audience = record(raw.audience)
  const tools = record(raw.tools)
  const path = record(raw.path)
  const value = record(raw.value)
  const article = record(raw.article)
  const trust = record(raw.trust)
  const risks = record(raw.risks)
  const resources = record(raw.resources)
  const about = record(raw.about)
  const cta = record(raw.cta)

  return {
    brand: pickString(raw, 'brand', base.brand),
    brandEn: pickString(raw, 'brandEn', base.brandEn),
    navLinks: Array.isArray(raw.navLinks)
      ? raw.navLinks.filter(isRecord).map((link) => ({ label: String(link.label ?? ''), href: String(link.href ?? '') }))
      : base.navLinks,
    hero: {
      eyebrow: pickString(hero, 'eyebrow', base.hero.eyebrow),
      title: pickString(hero, 'title', base.hero.title),
      titleAccent: pickString(hero, 'titleAccent', base.hero.titleAccent),
      slogan: pickString(hero, 'slogan', base.hero.slogan),
      subtitle: pickString(hero, 'subtitle', base.hero.subtitle),
      note: pickString(hero, 'note', base.hero.note),
      primaryCta: mergeLink(hero.primaryCta, base.hero.primaryCta),
      secondaryCta: mergeLink(hero.secondaryCta, base.hero.secondaryCta),
      tertiaryCta: mergeLink(hero.tertiaryCta, base.hero.tertiaryCta),
    },
    intro: {
      title: pickString(intro, 'title', base.intro.title),
      paragraphs: stringList(intro.paragraphs, base.intro.paragraphs),
      facts: Array.isArray(intro.facts)
        ? intro.facts.filter(isRecord).map((fact, index) => ({
            label: pickString(fact, 'label', base.intro.facts[index]?.label ?? ''),
            value: pickString(fact, 'value', base.intro.facts[index]?.value ?? ''),
          }))
        : base.intro.facts,
    },
    audience: {
      title: pickString(audience, 'title', base.audience.title),
      intro: pickString(audience, 'intro', base.audience.intro),
      fitTitle: pickString(audience, 'fitTitle', base.audience.fitTitle),
      fit: stringList(audience.fit, base.audience.fit),
      cautionTitle: pickString(audience, 'cautionTitle', base.audience.cautionTitle),
      caution: stringList(audience.caution, base.audience.caution),
    },
    tools: {
      title: pickString(tools, 'title', base.tools.title),
      intro: pickString(tools, 'intro', base.tools.intro),
      rows: Array.isArray(tools.rows)
        ? tools.rows.filter(isRecord).map((row, index) => ({
            name: pickString(row, 'name', base.tools.rows[index]?.name ?? ''),
            bestFor: pickString(row, 'bestFor', base.tools.rows[index]?.bestFor ?? ''),
            feature: pickString(row, 'feature', base.tools.rows[index]?.feature ?? ''),
            question: pickString(row, 'question', base.tools.rows[index]?.question ?? ''),
          }))
        : base.tools.rows,
    },
    path: {
      title: pickString(path, 'title', base.path.title),
      intro: pickString(path, 'intro', base.path.intro),
      steps: Array.isArray(path.steps)
        ? path.steps.filter(isRecord).map((step, index) => ({
            title: pickString(step, 'title', base.path.steps[index]?.title ?? ''),
            description: pickString(step, 'description', base.path.steps[index]?.description ?? ''),
          }))
        : base.path.steps,
      caveat: pickString(path, 'caveat', base.path.caveat),
    },
    value: {
      title: pickString(value, 'title', base.value.title),
      intro: pickString(value, 'intro', base.value.intro),
      items: stringList(value.items, base.value.items),
    },
    article: {
      title: pickString(article, 'title', base.article.title),
      subtitle: pickString(article, 'subtitle', base.article.subtitle),
      outline: stringList(article.outline, base.article.outline),
      conclusion: pickString(article, 'conclusion', base.article.conclusion),
    },
    trust: {
      title: pickString(trust, 'title', base.trust.title),
      points: Array.isArray(trust.points)
        ? trust.points.filter(isRecord).map((point, index) => ({
            label: pickString(point, 'label', base.trust.points[index]?.label ?? ''),
            text: pickString(point, 'text', base.trust.points[index]?.text ?? ''),
          }))
        : base.trust.points,
      quote: pickString(trust, 'quote', base.trust.quote),
    },
    risks: {
      title: pickString(risks, 'title', base.risks.title),
      intro: pickString(risks, 'intro', base.risks.intro),
      items: Array.isArray(risks.items)
        ? risks.items.filter(isRecord).map((item, index) => ({
            title: pickString(item, 'title', base.risks.items[index]?.title ?? ''),
            description: pickString(item, 'description', base.risks.items[index]?.description ?? ''),
          }))
        : base.risks.items,
    },
    resources: {
      title: pickString(resources, 'title', base.resources.title),
      intro: pickString(resources, 'intro', base.resources.intro),
      note: pickString(resources, 'note', base.resources.note),
      categories: Array.isArray(resources.categories)
        ? resources.categories.filter(isRecord).map((category, index) => ({
            name: pickString(category, 'name', base.resources.categories[index]?.name ?? ''),
            description: pickString(category, 'description', base.resources.categories[index]?.description ?? ''),
          }))
        : base.resources.categories,
    },
    about: {
      title: pickString(about, 'title', base.about.title),
      paragraphs: stringList(about.paragraphs, base.about.paragraphs),
      principles: stringList(about.principles, base.about.principles),
      partners: stringList(about.partners, base.about.partners),
    },
    cta: {
      title: pickString(cta, 'title', base.cta.title),
      subtitle: pickString(cta, 'subtitle', base.cta.subtitle),
      buttonLabel: pickString(cta, 'buttonLabel', base.cta.buttonLabel),
    },
    footerColumns: Array.isArray(raw.footerColumns)
      ? raw.footerColumns.filter(isRecord).map((column, index) => ({
          title: pickString(column, 'title', base.footerColumns[index]?.title ?? ''),
          links: Array.isArray(column.links)
            ? column.links.filter(isRecord).map((link) => ({
                label: String(link.label ?? ''),
                href: String(link.href ?? ''),
              }))
            : (base.footerColumns[index]?.links ?? []),
        }))
      : base.footerColumns,
    footerNote: pickString(raw, 'footerNote', base.footerNote),
  }
}

function mergeResources(raw: unknown): ResourceItem[] {
  if (!isRecord(raw) || !Array.isArray(raw.docs)) {
    return []
  }

  return raw.docs.filter(isRecord).map((doc) => ({
    title: String(doc.title ?? ''),
    description: String(doc.description ?? ''),
    url: String(doc.url ?? ''),
    category: String(doc.category ?? ''),
    featured: Boolean(doc.featured),
  }))
}

export interface ContentResult {
  content: LandingContent
  resources: ResourceItem[]
  source: 'cms' | 'fallback'
}

export async function loadLandingContent(): Promise<ContentResult> {
  if (!CMS_URL) {
    return { content: fallbackContent, resources: [], source: 'fallback' }
  }

  try {
    const [landingResponse, resourcesResponse] = await Promise.all([
      fetch(`${CMS_URL}/api/globals/landing?depth=0`, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(4000),
      }),
      fetch(`${CMS_URL}/api/resources?limit=200&depth=0&sort=order`, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(4000),
      }).catch(() => null),
    ])

    if (!landingResponse.ok) {
      throw new Error(`CMS responded with ${landingResponse.status}`)
    }

    const landing: unknown = await landingResponse.json()
    const resourcesJson: unknown = resourcesResponse && resourcesResponse.ok ? await resourcesResponse.json() : null

    return {
      content: mergeLanding(landing),
      resources: mergeResources(resourcesJson),
      source: 'cms',
    }
  } catch {
    return { content: fallbackContent, resources: [], source: 'fallback' }
  }
}

export interface LeadPayload {
  name: string
  company: string
  role: string
  contact: string
  region: string
  needType: string
  project: string
  hasOrders: string
  message: string
}

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean; message: string }> {
  if (!CMS_URL) {
    return {
      ok: true,
      message: '已收到（本地演示模式）。启动 CMS 后，预约信息会写入后台并进入初筛流程。',
    }
  }

  try {
    const response = await fetch(`${CMS_URL}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) {
      throw new Error(`CMS responded with ${response.status}`)
    }
    return {
      ok: true,
      message: '已收到。融通出海会判断是否适合进入初谈；提交信息不等于接受委托，也不构成融资承诺。',
    }
  } catch {
    return {
      ok: false,
      message: '提交未成功，请稍后重试，或邮件联系 hello@rongtongchuhai.com。',
    }
  }
}

export interface SelfTestPayload {
  contact: string
  score: number
  verdict: string
  answers: string
  page: string
}

export async function submitSelfTest(
  payload: SelfTestPayload,
): Promise<{ ok: boolean; message: string }> {
  if (!CMS_URL) {
    return {
      ok: true,
      message: '已收到（本地演示模式）。启动 CMS 后，自测结果会写入后台并推送到顾问群。',
    }
  }

  try {
    const response = await fetch(`${CMS_URL}/api/self-test-results`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) {
      throw new Error(`CMS responded with ${response.status}`)
    }
    return {
      ok: true,
      message: '已发送。融通出海会按初筛结论给你一份解读建议；这不代表授信或融资批准。',
    }
  } catch {
    return {
      ok: false,
      message: '发送未成功，请稍后重试，或直接预约沟通。',
    }
  }
}
