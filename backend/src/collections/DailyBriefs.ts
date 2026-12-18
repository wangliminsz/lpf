import type { CollectionConfig } from 'payload'

import { TOPIC_OPTIONS } from '../lib/topics'

const CATEGORIES = [
  { label: '政策与监管', value: 'policy' },
  { label: '香港 LPF 与基金', value: 'hk_fund' },
  { label: '出海融资与交易', value: 'deals' },
  { label: '市场与资金', value: 'markets' },
  { label: '风险与合规', value: 'risk' },
]

export const DailyBriefs: CollectionConfig = {
  slug: 'daily-briefs',
  labels: {
    singular: '每日简报',
    plural: '出海资讯',
  },
  admin: {
    useAsTitle: 'headline',
    defaultColumns: ['date', 'headline', 'status', 'itemCount'],
    group: '内容 Content',
    description:
      '由 news-bot 自动写入，默认草稿，人工复核后改为「已发布」才会出现在网站与列表中。',
  },
  access: {
    read: ({ req: { user } }) =>
      user ? true : { status: { equals: 'published' } },
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  defaultSort: '-date',
  fields: [
    {
      name: 'date',
      label: '日期',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'YYYY-MM-DD，同一天重复运行会覆盖该期内容。' },
    },
    {
      name: 'headline',
      label: '当日主题',
      type: 'text',
      required: true,
      maxLength: 120,
    },
    {
      name: 'lead',
      label: '导语',
      type: 'textarea',
      maxLength: 500,
    },
    {
      name: 'items',
      label: '资讯条目',
      type: 'array',
      labels: { singular: '条目', plural: '条目' },
      fields: [
        {
          name: 'category',
          label: '内容类型',
          type: 'select',
          required: true,
          options: CATEGORIES,
        },
        {
          name: 'topics',
          label: '所属板块',
          type: 'select',
          hasMany: true,
          options: TOPIC_OPTIONS,
          admin: { description: '可多选；政策、风险类条目常横跨多个板块。' },
        },
        { name: 'title', label: '标题', type: 'text', required: true },
        { name: 'note', label: '解读', type: 'textarea' },
        { name: 'source', label: '来源', type: 'text' },
        { name: 'url', label: '原文链接', type: 'text' },
        { name: 'published', label: '发布时间', type: 'text' },
      ],
    },
    {
      name: 'takeaway',
      label: '一句话建议',
      type: 'textarea',
      maxLength: 400,
    },
    {
      name: 'riskNote',
      label: '今日风险',
      type: 'textarea',
      maxLength: 400,
    },
    {
      name: 'status',
      label: '状态',
      type: 'select',
      defaultValue: 'draft',
      required: true,
      options: [
        { label: '草稿（不对外）', value: 'draft' },
        { label: '已发布', value: 'published' },
      ],
    },
    {
      name: 'generatedAt',
      label: '生成时间',
      type: 'text',
      admin: { readOnly: true },
    },
  ],
}
