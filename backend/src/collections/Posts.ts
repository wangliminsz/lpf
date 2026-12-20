import type { CollectionAfterChangeHook, CollectionConfig, CollectionSlug } from 'payload'

import { convertLexicalToHTMLAsync } from '@payloadcms/richtext-lexical/html-async'

import { TOPIC_OPTIONS } from '../lib/topics'

const syncHtml: CollectionAfterChangeHook = async ({ doc, req, context }) => {
  if (context?.skipHtml) return doc
  if (!doc.body) return doc
  try {
    const html = await convertLexicalToHTMLAsync({
      data: doc.body,
      disableContainer: true,
      populate: (async ({
        id,
        collectionSlug,
      }: {
        id: number | string
        collectionSlug: string
      }) => {
        try {
          return await req.payload.findByID({
            collection: collectionSlug as CollectionSlug,
            id,
            depth: 0,
            req,
          })
        } catch {
          return undefined
        }
      }) as never,
    })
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
    defaultColumns: ['title', 'category', 'topics', 'showOnTopic', 'status', 'publishedAt'],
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
      label: '栏目',
      type: 'select',
      defaultValue: 'structure',
      options: [
        { label: '产业出海', value: 'industry' },
        { label: '结构设计', value: 'structure' },
        { label: '融资工具', value: 'finance' },
        { label: '合规边界', value: 'compliance' },
        { label: '案例复盘', value: 'cases' },
        { label: '市场观察', value: 'market' },
      ],
      admin: {
        description:
          '产业出海是跨板块的产业视角栏目，文章仍可同时勾选多个所属板块，出现在对应板块页。',
      },
    },
    {
      name: 'topics',
      label: '所属板块',
      type: 'select',
      hasMany: true,
      options: TOPIC_OPTIONS,
      admin: { description: '可多选；决定文章出现在哪些板块页。' },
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
      name: 'references',
      label: '参考链接',
      type: 'array',
      maxRows: 9,
      labels: { singular: '链接', plural: '参考链接' },
      admin: {
        description:
          '文章引用的原文或来源，最多 9 条。前台会展示为可点击链接；小程序中可一键复制到浏览器打开。',
      },
      fields: [
        {
          name: 'label',
          label: '链接标题',
          type: 'text',
          required: true,
          maxLength: 120,
          admin: { description: '展示给读者的名称，如「香港特区政府新闻公报：演讲全文」。' },
        },
        {
          name: 'url',
          label: '链接地址',
          type: 'text',
          required: true,
          admin: { placeholder: 'https://' },
        },
      ],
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
      name: 'showOnTopic',
      label: '放到板块页',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          '勾选后出现在对应板块页的「长文与复盘」；不勾选只在洞察列表显示，避免板块页越堆越长。',
      },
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
