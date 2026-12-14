import type { CollectionConfig } from 'payload'

import { joinFeishuRows, sendFeishuText } from '../lib/feishu'

export const SelfTestResults: CollectionConfig = {
  slug: 'self-test-results',
  labels: {
    singular: '自测结果',
    plural: '自测结果',
  },
  admin: {
    useAsTitle: 'contact',
    defaultColumns: ['contact', 'score', 'verdict', 'createdAt'],
    group: '业务 Business',
  },
  access: {
    create: () => true,
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return doc
        await sendFeishuText(
          req.payload,
          joinFeishuRows('**新的自测结果（用户主动提交）**', [
            ['联系方式', doc.contact],
            ['得分', `${doc.score} / 20`],
            ['结论', doc.verdict],
            ['答案摘要', doc.answers],
          ]),
        )
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'contact',
      label: '联系方式',
      type: 'text',
      required: true,
      maxLength: 160,
    },
    {
      name: 'score',
      label: '得分（满分 20）',
      type: 'number',
      required: true,
      min: 0,
      max: 20,
    },
    {
      name: 'verdict',
      label: '初筛结论',
      type: 'text',
      maxLength: 160,
    },
    {
      name: 'answers',
      label: '答案摘要',
      type: 'textarea',
      maxLength: 2000,
    },
    {
      name: 'page',
      label: '来源页面',
      type: 'text',
      maxLength: 200,
    },
    {
      name: 'status',
      label: '处理状态',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: '新提交', value: 'new' },
        { label: '已解读', value: 'reviewed' },
        { label: '已联系', value: 'contacted' },
        { label: '忽略', value: 'ignored' },
      ],
    },
    {
      name: 'notes',
      label: '内部备注',
      type: 'textarea',
      access: {
        read: ({ req: { user } }) => Boolean(user),
      },
    },
  ],
}
