import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'

import { joinFeishuRows, sendFeishuText } from '../lib/feishu'

const notifyFeishu: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  await sendFeishuText(
    req.payload,
    joinFeishuRows('**新的预约沟通**', [
      ['公司', doc.company],
      ['姓名', doc.name],
      ['职务', doc.role],
      ['联系方式', doc.contact],
      ['所在地区', doc.region],
      ['需求类型', doc.needType],
      ['订单情况', doc.hasOrders],
      ['项目一句话', doc.project],
      ['希望沟通的内容', doc.message],
    ]),
  )
  return doc
}

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: {
    singular: '预约沟通',
    plural: '预约沟通',
  },
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['company', 'name', 'needType', 'hasOrders', 'createdAt'],
    group: '业务 Business',
  },
  hooks: {
    afterChange: [notifyFeishu],
  },
  access: {
    create: () => true,
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'name',
      label: '姓名',
      type: 'text',
      required: true,
      maxLength: 80,
    },
    {
      name: 'company',
      label: '公司',
      type: 'text',
      required: true,
      maxLength: 160,
    },
    {
      name: 'role',
      label: '职务',
      type: 'text',
      maxLength: 80,
    },
    {
      name: 'contact',
      label: '联系方式',
      type: 'text',
      required: true,
      maxLength: 160,
    },
    {
      name: 'region',
      label: '所在地区',
      type: 'text',
      maxLength: 80,
    },
    {
      name: 'needType',
      label: '需求类型',
      type: 'select',
      options: ['架构初谈', '自测结果解读', '资源与内容合作', '其他'],
    },
    {
      name: 'project',
      label: '项目一句话',
      type: 'textarea',
      required: true,
      maxLength: 600,
    },
    {
      name: 'hasOrders',
      label: '订单情况',
      type: 'select',
      options: ['已有稳定订单', '有订单，尚未放量', '暂无订单，准备中'],
    },
    {
      name: 'message',
      label: '希望沟通的内容',
      type: 'textarea',
      maxLength: 800,
    },
    {
      name: 'status',
      label: '处理状态',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: '新提交', value: 'new' },
        { label: '已联系', value: 'contacted' },
        { label: '已初谈', value: 'screened' },
        { label: '暂不推进', value: 'declined' },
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
