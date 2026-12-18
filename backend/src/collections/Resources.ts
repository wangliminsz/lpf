import type { CollectionConfig } from 'payload'

export const Resources: CollectionConfig = {
  slug: 'resources',
  labels: {
    singular: '出海资源条目',
    plural: '出海资源导航',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'order', 'featured'],
    group: '内容 Content',
    description: '第二批内容：按五类整理公开来源，前端按类别自动分组。',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: '官方政策与办事平台', value: '官方政策与办事平台' },
        { label: 'B2B 外贸获客', value: 'B2B 外贸获客' },
        { label: '跨境零售与品牌', value: '跨境零售与品牌' },
        { label: '调研与情报工具', value: '调研与情报工具' },
        { label: '资讯、社群与服务', value: '资讯、社群与服务' },
        { label: '香港 LPF 与跨境融资', value: '香港 LPF 与跨境融资' },
        { label: '香港上市与资本市场', value: '香港上市与资本市场' },
        { label: '债券与供应链金融', value: '债券与供应链金融' },
        { label: '家族信托与财富传承', value: '家族信托与财富传承' },
        { label: '香港保险与财富保障', value: '香港保险与财富保障' },
      ],
    },
    {
      name: 'url',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      admin: { description: '一句话说明用途与适用阶段。' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { description: '数值越小越靠前。' },
    },
  ],
}
