export interface NavLink {
  label: string
  href: string
}

export interface CtaLink {
  label: string
  href: string
}

export interface HeroContent {
  eyebrow: string
  title: string
  titleAccent: string
  slogan: string
  subtitle: string
  note: string
  primaryCta: CtaLink
  secondaryCta: CtaLink
  tertiaryCta: CtaLink
}

export interface Fact {
  label: string
  value: string
}

export interface IntroContent {
  title: string
  paragraphs: string[]
  facts: Fact[]
}

export interface AudienceContent {
  title: string
  intro: string
  fitTitle: string
  fit: string[]
  cautionTitle: string
  caution: string[]
}

export interface ToolRow {
  name: string
  bestFor: string
  feature: string
  question: string
}

export interface ToolsContent {
  title: string
  intro: string
  rows: ToolRow[]
}

export interface Step {
  title: string
  description: string
}

export interface PathContent {
  title: string
  intro: string
  steps: Step[]
  caveat: string
}

export interface ValueContent {
  title: string
  intro: string
  items: string[]
}

export interface ArticleContent {
  title: string
  subtitle: string
  outline: string[]
  conclusion: string
}

export interface TrustContent {
  title: string
  points: { label: string; text: string }[]
  quote: string
}

export interface RiskItem {
  title: string
  description: string
}

export interface RisksContent {
  title: string
  intro: string
  items: RiskItem[]
}

export interface ResourceCategory {
  name: string
  description: string
}

export interface ResourceItem {
  title: string
  description: string
  url: string
  category: string
  featured: boolean
}

export interface ResourcesContent {
  title: string
  intro: string
  note: string
  categories: ResourceCategory[]
}

export interface AboutContent {
  title: string
  paragraphs: string[]
  principles: string[]
  partners: string[]
}

export interface FooterColumn {
  title: string
  links: NavLink[]
}

export interface LandingContent {
  brand: string
  brandEn: string
  navLinks: NavLink[]
  hero: HeroContent
  intro: IntroContent
  audience: AudienceContent
  tools: ToolsContent
  path: PathContent
  value: ValueContent
  article: ArticleContent
  trust: TrustContent
  risks: RisksContent
  resources: ResourcesContent
  about: AboutContent
  cta: {
    title: string
    subtitle: string
    buttonLabel: string
  }
  footerColumns: FooterColumn[]
  footerNote: string
}

export interface SelfTestOption {
  label: string
  score: number
  blockers?: boolean
}

export interface SelfTestQuestion {
  id: string
  label: string
  hint?: string
  options: SelfTestOption[]
}
