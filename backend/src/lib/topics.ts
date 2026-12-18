export type TopicKey =
  | 'hk_listing'
  | 'hk_fund'
  | 'bond_scf'
  | 'go_global'
  | 'trust'
  | 'insurance'

export const TOPIC_OPTIONS: { label: string; value: TopicKey }[] = [
  { label: '香港上市与资本市场', value: 'hk_listing' },
  { label: '香港 LPF 基金与私募', value: 'hk_fund' },
  { label: '债券与供应链金融', value: 'bond_scf' },
  { label: '企业出海与跨境架构', value: 'go_global' },
  { label: '家族信托与财富传承', value: 'trust' },
  { label: '香港保险与财富保障', value: 'insurance' },
]

export const TOPIC_LABELS: Record<TopicKey, string> = TOPIC_OPTIONS.reduce(
  (acc, option) => {
    acc[option.value] = option.label
    return acc
  },
  {} as Record<TopicKey, string>,
)
