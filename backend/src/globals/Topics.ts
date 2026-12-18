import type { GlobalConfig } from 'payload'

import { TOPIC_OPTIONS } from '../lib/topics'

export const Topics: GlobalConfig = {
  slug: 'topics',
  label: '六大板块 · 定位页',
  admin: {
    group: '内容 Content',
    description:
      '六大金融服务板块的定位页文案。前端「板块」页与板块详情页按此渲染；状态为「即将开放」的板块仅展示定位信息。',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'items',
      label: '板块',
      type: 'array',
      labels: { singular: '板块', plural: '板块' },
      fields: [
        {
          name: 'key',
          label: '标识',
          type: 'select',
          required: true,
          options: TOPIC_OPTIONS,
          admin: { description: '与资讯、文章的板块字段对应，发布后不建议修改。' },
        },
        { name: 'name', label: '名称', type: 'text', required: true },
        {
          name: 'tagline',
          label: '一句话定位',
          type: 'text',
          required: true,
          maxLength: 60,
        },
        {
          name: 'summary',
          label: '定位说明',
          type: 'text',
          hasMany: true,
          admin: { description: '2–4 段，依次展示在定位页顶部。' },
        },
        {
          name: 'faqs',
          label: '入门问答',
          type: 'array',
          labels: { singular: '问答', plural: '问答' },
          fields: [
            { name: 'question', label: '问题', type: 'text', required: true },
            { name: 'answer', label: '回答', type: 'textarea', required: true },
          ],
        },
        {
          name: 'disclaimer',
          label: '板块免责声明',
          type: 'textarea',
          admin: { description: '该板块专属的边界说明，展示在定位页底部。' },
        },
        {
          name: 'status',
          label: '状态',
          type: 'select',
          defaultValue: 'live',
          required: true,
          options: [
            { label: '已开放', value: 'live' },
            { label: '即将开放', value: 'coming' },
          ],
        },
        {
          name: 'order',
          label: '排序',
          type: 'number',
          defaultValue: 0,
          admin: { description: '数值越小越靠前。' },
        },
      ],
    },
  ],
}
