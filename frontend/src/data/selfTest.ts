import type { SelfTestQuestion } from '../types/content'

export const selfTestQuestions: SelfTestQuestion[] = [
  {
    id: 'stage',
    label: '企业出海目前处于什么阶段？',
    options: [
      { label: '已落地，有本地收入', score: 2 },
      { label: '已落地，尚未起量', score: 1 },
      { label: '仍在规划', score: 0 },
    ],
  },
  {
    id: 'orders',
    label: '订单与回款情况如何？',
    options: [
      { label: '订单稳定，回款可验证', score: 2 },
      { label: '有订单，回款不稳定', score: 1 },
      { label: '只有意向或框架协议', score: 0 },
    ],
  },
  {
    id: 'margin',
    label: '主营业务的毛利率大致在哪个区间？',
    options: [
      { label: '25% 以上', score: 2 },
      { label: '10% – 25%', score: 1 },
      { label: '10% 以下', score: 0 },
    ],
  },
  {
    id: 'usage',
    label: '这笔资金主要用在哪里？',
    options: [
      { label: '备货、应收、订单周转', score: 2 },
      { label: '设备、认证、产能爬坡', score: 1 },
      { label: '长期资产或偿还旧债', score: 0 },
    ],
  },
  {
    id: 'tenor',
    label: '可以接受的资金期限是？',
    options: [
      { label: '与用途匹配，可接受 2–4 年', score: 2 },
      { label: '尚未确定', score: 1 },
      { label: '6 个月内必须回本', score: 0, blockers: true },
    ],
  },
  {
    id: 'collateral',
    label: '能提供哪些担保或控制抓手？',
    options: [
      { label: '母公司担保、应收质押或货物监管', score: 2 },
      { label: '有部分抓手，仍需设计', score: 1 },
      { label: '基本没有', score: 0 },
    ],
  },
  {
    id: 'cashcontrol',
    label: '回款账户是否可以监控？',
    options: [
      { label: '可以设监管账户，回款可控', score: 2 },
      { label: '部分可监控', score: 1 },
      { label: '不可控', score: 0 },
    ],
  },
  {
    id: 'equity',
    label: '能否接受股权或转股安排？',
    options: [
      { label: '可以谈股权或转股', score: 2 },
      { label: '视条件而定', score: 1 },
      { label: '完全不能接受稀释', score: 0 },
    ],
  },
  {
    id: 'dd',
    label: '是否愿意配合完整尽调？',
    options: [
      { label: '可提供完整资料', score: 2 },
      { label: '有保留，需先沟通', score: 1 },
      { label: '不愿配合', score: 0 },
    ],
  },
  {
    id: 'related',
    label: '是否存在关联负债或自融安排？',
    options: [
      { label: '没有关联负债与自融', score: 2 },
      { label: '少量关联往来，可以解释', score: 1 },
      { label: '存在自融或资金混用', score: 0, blockers: true },
    ],
  },
]

export interface SelfTestResult {
  key: 'preferred' | 'supply' | 'bank' | 'stop'
  title: string
  description: string
  nextStep: string
}

export const selfTestResults: Record<SelfTestResult['key'], SelfTestResult> = {
  preferred: {
    key: 'preferred',
    title: '可以进入股权 / 可转债讨论',
    description:
      '基础条件相对完整，真实交易与风险抓手都可验证。下一阶段是明确资金用途、期限和退出方式，做一次工具与结构匹配的初谈。',
    nextStep: '建议准备：近 12 个月订单与回款明细、主要客户结构、拟投入项目测算、可提供的担保清单。',
  },
  supply: {
    key: 'supply',
    title: '可以先研究订单或供应链结构',
    description:
      '真实交易基础尚可，但期限、回款控制或担保仍有缺口。先用订单封闭、应收质押、货物监管等方式验证闭环，再评估是否需要基金结构。',
    nextStep: '建议准备：订单合同与账期、库存与物流记录、回款路径说明、拟设监管账户的资金流。',
  },
  bank: {
    key: 'bank',
    title: '优先补银行与经营现金流',
    description:
      '当前更缺的是经营质量与可验证回款，而不是资本结构。先把订单、毛利与账期做扎实，再考虑外部资金，成本会更低。',
    nextStep: '建议先做：梳理 12 个月现金流、改善账期与库存周转、补齐抵押或担保结构，再评估银行授信。',
  },
  stop: {
    key: 'stop',
    title: '现阶段不建议推进',
    description:
      '存在短期资金投长期资产、自融、无法核验回款等硬伤。这类结构即便勉强搭建，也会在第一次压力测试中出问题。',
    nextStep: '建议先解决：经营与合规硬伤、关联方资金往来、可验证的收入与回款，再回来讨论。',
  },
}

export function evaluateSelfTest(scores: number[], blockers: boolean[]): SelfTestResult {
  const total = scores.reduce((sum, value) => sum + value, 0)
  if (blockers.some(Boolean)) {
    return selfTestResults.stop
  }
  if (total >= 16) {
    return selfTestResults.preferred
  }
  if (total >= 11) {
    return selfTestResults.supply
  }
  if (total >= 6) {
    return selfTestResults.bank
  }
  return selfTestResults.stop
}
