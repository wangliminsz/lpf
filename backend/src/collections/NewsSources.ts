import type { CollectionConfig } from 'payload'

export const NewsSources: CollectionConfig = {
  slug: 'news-sources',
  labels: {
    singular: '资讯源',
    plural: '资讯源',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'enabled', 'order'],
    group: '运营 Operations',
    description:
      '每日简报的抓取来源。RSS 填地址；Google/Bing 聚合填检索词。关闭 enabled 即停止抓取。',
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
      label: '名称',
      type: 'text',
      required: true,
      maxLength: 80,
    },
    {
      name: 'kind',
      label: '类型',
      type: 'select',
      required: true,
      defaultValue: 'rss',
      options: [
        { label: 'RSS 源', value: 'rss' },
        { label: 'Google News 聚合', value: 'google' },
        { label: 'Bing News 聚合', value: 'bing' },
      ],
    },
    {
      name: 'url',
      label: 'RSS 地址',
      type: 'text',
      admin: {
        condition: (data) => data?.kind === 'rss',
        description: '示例：https://www.info.gov.hk/gia/rss/general_zh.xml',
      },
    },
    {
      name: 'query',
      label: '聚合检索词',
      type: 'text',
      admin: {
        condition: (data) => data?.kind === 'google' || data?.kind === 'bing',
        description: '示例：有限合伙基金 香港。仅在服务器可访问对应聚合服务时有效。',
      },
    },
    {
      name: 'categories',
      label: '归属分类',
      type: 'select',
      hasMany: true,
      options: [
        { label: '政策与监管', value: 'policy' },
        { label: '香港 LPF 与基金', value: 'hk_fund' },
        { label: '出海融资与交易', value: 'deals' },
        { label: '市场与资金', value: 'markets' },
        { label: '风险与合规', value: 'risk' },
      ],
      admin: {
        description: '留空表示参与全部分类的内容匹配。',
      },
    },
    {
      name: 'keywords',
      label: '关键词',
      type: 'text',
      admin: {
        description: '逗号分隔，命中任一即收录；留空表示不过滤。',
      },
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
