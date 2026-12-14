import type { CollectionConfig } from 'payload'

export const FeishuGroups: CollectionConfig = {
  slug: 'feishu-groups',
  labels: {
    singular: '飞书群',
    plural: '飞书群',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'enabled', 'topics', 'order'],
    group: '运营 Operations',
    description: '每日资讯简报的推送目标。只填自定义机器人 webhook；关闭 enabled 即暂停推送。',
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  defaultSort: 'order',
  fields: [
    {
      name: 'title',
      label: '群名称',
      type: 'text',
      required: true,
      maxLength: 80,
    },
    {
      name: 'webhook',
      label: '机器人 webhook',
      type: 'text',
      required: true,
      admin: {
        description: 'https://open.feishu.cn/open-apis/bot/v2/hook/...',
      },
    },
    {
      name: 'topics',
      label: '订阅内容',
      type: 'select',
      hasMany: true,
      defaultValue: ['daily'],
      options: [
        { label: '每日简报', value: 'daily' },
        { label: '政策与监管', value: 'policy' },
        { label: '香港 LPF', value: 'hk_fund' },
        { label: '出海融资', value: 'deals' },
        { label: '风险提示', value: 'risk' },
      ],
    },
    {
      name: 'enabled',
      label: '启用',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'order',
      label: '排序',
      type: 'number',
      defaultValue: 10,
      admin: { description: '数值越小越靠前。' },
    },
    {
      name: 'notes',
      label: '备注',
      type: 'textarea',
    },
  ],
}
