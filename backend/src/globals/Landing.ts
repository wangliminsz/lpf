import type { GlobalConfig } from 'payload'

export const Landing: GlobalConfig = {
  slug: 'landing',
  label: '融通出海 · 首页内容',
  admin: {
    group: '内容 Content',
    description: 'LPF 介绍站的全部栏目文案，前端按栏目结构渲染。',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    { name: 'brand', type: 'text', required: true, defaultValue: '融通出海' },
    { name: 'brandEn', type: 'text', required: true, defaultValue: 'GlobalLink from Hongkong' },
    {
      name: 'navLinks',
      type: 'array',
      labels: { singular: '导航项', plural: '导航项' },
      maxRows: 10,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
    {
      name: 'hero',
      type: 'group',
      label: '首屏',
      fields: [
        { name: 'eyebrow', type: 'text', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'titleAccent', type: 'text', required: true },
        { name: 'slogan', type: 'text' },
        { name: 'subtitle', type: 'textarea', required: true },
        { name: 'note', type: 'text' },
        {
          name: 'primaryCta',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text', required: true },
          ],
        },
        {
          name: 'secondaryCta',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text', required: true },
          ],
        },
        {
          name: 'tertiaryCta',
          type: 'group',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'intro',
      type: 'group',
      label: 'LPF 入门',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'paragraphs', type: 'text', hasMany: true },
        {
          name: 'facts',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'audience',
      type: 'group',
      label: '出海场景',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'intro', type: 'textarea' },
        { name: 'fitTitle', type: 'text', required: true },
        { name: 'fit', type: 'text', hasMany: true },
        { name: 'cautionTitle', type: 'text', required: true },
        { name: 'caution', type: 'text', hasMany: true },
      ],
    },
    {
      name: 'tools',
      type: 'group',
      label: '融资工具箱',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'intro', type: 'textarea' },
        {
          name: 'rows',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'bestFor', type: 'text', required: true },
            { name: 'feature', type: 'text', required: true },
            { name: 'question', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'path',
      type: 'group',
      label: '运作流程',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'intro', type: 'textarea' },
        {
          name: 'steps',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
        { name: 'caveat', type: 'textarea' },
      ],
    },
    {
      name: 'value',
      type: 'group',
      label: '判断框架',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'intro', type: 'textarea' },
        { name: 'items', type: 'text', hasMany: true },
      ],
    },
    {
      name: 'article',
      type: 'group',
      label: '镇站长文',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'subtitle', type: 'text' },
        { name: 'outline', type: 'text', hasMany: true },
        { name: 'conclusion', type: 'textarea' },
      ],
    },
    {
      name: 'trust',
      type: 'group',
      label: '信任区',
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'points',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
          ],
        },
        { name: 'quote', type: 'text' },
      ],
    },
    {
      name: 'risks',
      type: 'group',
      label: '风险与红线',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'intro', type: 'textarea' },
        {
          name: 'items',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
      ],
    },
    {
      name: 'resources',
      type: 'group',
      label: '资源导航',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'intro', type: 'textarea' },
        { name: 'note', type: 'textarea' },
        {
          name: 'categories',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
      ],
    },
    {
      name: 'about',
      type: 'group',
      label: '关于与合作',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'paragraphs', type: 'text', hasMany: true },
        { name: 'principles', type: 'text', hasMany: true },
        { name: 'partners', type: 'text', hasMany: true },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: '预约沟通',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'subtitle', type: 'textarea' },
        { name: 'buttonLabel', type: 'text', required: true, defaultValue: '提交预约' },
      ],
    },
    {
      name: 'footerColumns',
      type: 'array',
      label: '页脚栏目',
      maxRows: 5,
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'links',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'href', type: 'text', required: true },
          ],
        },
      ],
    },
    { name: 'footerNote', type: 'textarea' },
  ],
}
