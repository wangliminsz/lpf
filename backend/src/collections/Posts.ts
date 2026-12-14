import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'

import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html'

const syncHtml: CollectionAfterChangeHook = async ({ doc, req, context }) => {
  if (context?.skipHtml) return doc
  if (!doc.body) return doc
  try {
    const html = convertLexicalToHTML({ data: doc.body, disableContainer: true })
    if (html !== doc.html) {
      await req.payload.update({
        collection: 'posts',
        id: doc.id,
        data: { html },
        context: { skipHtml: true },
        req,
      })
    }
  } catch (error) {
    req.payload.logger.error({ err: error }, '富文本转 HTML 失败')
  }
  return doc
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: '洞察文章',
    plural: '洞察',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', 'publishedAt'],
    group: '内容 Content',
    description: '常青深度内容：后台编辑富文本，保存时自动生成 html 字段供前端渲染。',
  },
  access: {
    read: ({ req: { user } }) => (user ? true : { status: { equals: 'published' } }),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  defaultSort: '-publishedAt',
  hooks: {
    afterChange: [syncHtml],
  },
  fields: [
    {
      name: 'title',
      label: '标题',
      type: 'text',
      required: true,
      maxLength: 120,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: '用于链接，如 lpf-structure-basics；发布后不建议修改。',
      },
    },
    {
      name: 'excerpt',
      label: '导语',
      type: 'textarea',
      maxLength: 300,
      admin: { description: '列表页摘要，80–120 字。' },
    },
    {
      name: 'category',
      label: '分类',
      type: 'select',
      defaultValue: 'structure',
      options: [
        { label: '结构设计', value: 'structure' },
        { label: '融资工具', value: 'finance' },
        { label: '合规边界', value: 'compliance' },
        { label: '案例复盘', value: 'cases' },
        { label: '市场观察', value: 'market' },
      ],
    },
    {
      name: 'cover',
      label: '封面图',
      type: 'relationship',
      relationTo: 'media',
      admin: { description: '可选，建议 1600×900。' },
    },
    {
      name: 'body',
      label: '正文',
      type: 'richText',
    },
    {
      name: 'html',
      label: '渲染 HTML',
      type: 'textarea',
      admin: {
        readOnly: true,
        description: '由正文自动生成，请勿手改。',
      },
    },
    {
      name: 'tags',
      label: '标签',
      type: 'text',
      admin: { description: '逗号分隔，如：LPF, 股权, 合规' },
    },
    {
      name: 'author',
      label: '作者',
      type: 'text',
    },
    {
      name: 'reviewer',
      label: '审校',
      type: 'text',
      admin: { description: '合规/法务复核人，可写机构名。' },
    },
    {
      name: 'readingTime',
      label: '阅读时长',
      type: 'text',
      admin: { description: '如「约 8 分钟」，留空则按字数估算。' },
    },
    {
      name: 'publishedAt',
      label: '发布日期',
      type: 'date',
      admin: { date: { pickerAppearance: 'dayOnly' } },
    },
    {
      name: 'featured',
      label: '置顶',
      type: 'checkbox',
      defaultValue: false,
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
      type: 'collapsible',
      label: 'SEO',
      fields: [
        { name: 'metaTitle', label: 'Meta 标题', type: 'text', maxLength: 120 },
        { name: 'metaDescription', label: 'Meta 描述', type: 'textarea', maxLength: 300 },
        { name: 'ogImage', label: '分享图', type: 'relationship', relationTo: 'media' },
      ],
    },
  ],
}
