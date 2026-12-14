/**
 * 内容初始化：把仓库里的 fixtures/seed-content.json 灌入 CMS。
 *
 * 用法：npm run seed:content
 * 幂等：按唯一键（资源 title、资讯源 title、洞察 slug、简报 date）判断，重复执行不会重复插入。
 */
import fs from 'node:fs'
import path from 'node:path'

import { getPayload } from 'payload'

import config from '../payload.config'

type Fixture = {
  resources: Record<string, unknown>[]
  newsSources: Record<string, unknown>[]
  feishuGroups: Record<string, unknown>[]
  posts: Record<string, unknown>[]
  dailyBriefs: Record<string, unknown>[]
}

const fixturePath = path.resolve(process.cwd(), 'src/fixtures/seed-content.json')
const data = JSON.parse(fs.readFileSync(fixturePath, 'utf8')) as Fixture

const payload = await getPayload({ config })

async function upsert(
  collection: string,
  where: Record<string, unknown>,
  body: Record<string, unknown>,
  label: string,
) {
  const found = await payload.find({
    collection: collection as never,
    where: where as never,
    limit: 1,
    depth: 0,
  })
  if (found.docs.length > 0) {
    return 'skip'
  }
  await payload.create({ collection: collection as never, data: body as never })
  return 'create'
}

let created = 0
let skipped = 0

for (const item of data.resources) {
  const result = await upsert('resources', { title: { equals: item.title } }, item, '资源')
  result === 'create' ? created++ : skipped++
}

for (const item of data.newsSources) {
  const result = await upsert('news-sources', { title: { equals: item.title } }, item, '资讯源')
  result === 'create' ? created++ : skipped++
}

const updatePosts = process.env.SEED_UPDATE_POSTS === '1'

for (const item of data.posts) {
  const existing = await payload.find({
    collection: 'posts',
    where: { slug: { equals: item.slug } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length === 0) {
    await payload.create({ collection: 'posts', data: item as never })
    created++
  } else if (updatePosts) {
    await payload.update({
      collection: 'posts',
      id: existing.docs[0].id,
      data: item as never,
    })
    payload.logger.info(`已更新洞察：${item.slug}`)
  } else {
    skipped++
  }
}

for (const item of data.dailyBriefs) {
  const result = await upsert('daily-briefs', { date: { equals: item.date } }, item, '简报')
  result === 'create' ? created++ : skipped++
}

// 飞书群只建一个，webhook 从环境变量读取，不写进仓库
const webhook = process.env.FEISHU_WEBHOOK_URL ?? ''
if (webhook) {
  const existing = await payload.find({
    collection: 'feishu-groups',
    where: { title: { equals: '融通出海 · 每日资讯群' } },
    limit: 1,
  })
  if (existing.docs.length === 0) {
    await payload.create({
      collection: 'feishu-groups',
      data: {
        title: '融通出海 · 每日资讯群',
        webhook,
        topics: ['daily'],
        enabled: true,
        order: 10,
      },
    })
    created++
    payload.logger.info('已创建飞书群（webhook 来自 FEISHU_WEBHOOK_URL）')
  } else {
    skipped++
  }
} else {
  payload.logger.warn('未设置 FEISHU_WEBHOOK_URL，跳过飞书群创建')
}

payload.logger.info(`内容初始化完成：新建 ${created} 条，跳过 ${skipped} 条`)
process.exit(0)
