/**
 * 创建或重置管理员账号。
 *
 * 用法：
 *   SEED_ADMIN_EMAIL=tprice@163.com SEED_ADMIN_PASSWORD='你的密码' npm run set-admin
 *
 * 说明：会按邮箱查找用户；存在则重置密码，不存在则创建。
 * 密码至少 8 位；修改后立即生效，无需重启 CMS。
 */
import { getPayload } from 'payload'

import config from '../payload.config'

const email = process.env.SEED_ADMIN_EMAIL ?? 'admin@rongtongchuhai.com'
const password = process.env.SEED_ADMIN_PASSWORD
const name = process.env.SEED_ADMIN_NAME ?? '融通出海 管理员'

async function main() {
  if (!password || password.length < 8) {
    throw new Error('请通过 SEED_ADMIN_PASSWORD 提供至少 8 位的密码')
  }

  const payload = await getPayload({ config })

  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    depth: 0,
  })

  if (existing.docs.length > 0) {
    const user = existing.docs[0]
    await payload.update({
      collection: 'users',
      id: user.id,
      data: { email, password, name },
    })
    payload.logger.info(`已重置管理员密码：${email}`)
  } else {
    await payload.create({
      collection: 'users',
      data: { email, password, name, role: 'admin' },
    })
    payload.logger.info(`已创建管理员：${email}`)
  }

  process.exit(0)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
