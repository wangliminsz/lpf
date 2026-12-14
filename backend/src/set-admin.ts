/**
 * 创建或重置管理员账号。
 *
 * 用法：
 *   SEED_ADMIN_EMAIL=tprice@163.com SEED_ADMIN_PASSWORD='你的密码' npm run set-admin
 *
 * 说明：会按邮箱查找用户；存在则重置密码，不存在则创建。
 * 密码至少 8 位；修改后立即生效，无需重启 CMS。
 */
import fs from 'node:fs'
import path from 'node:path'

import { getPayload } from 'payload'

import config from '../payload.config'

/** payload run 不保证加载 .env，这里手动补一次（支持单/双引号） */
function loadDotEnv() {
  const file = path.resolve(process.cwd(), '.env')
  if (!fs.existsSync(file)) return
  for (const rawLine of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const index = line.indexOf('=')
    if (index <= 0) continue
    const key = line.slice(0, index).trim()
    let value = line.slice(index + 1).trim()
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = value
  }
}

loadDotEnv()

const email = process.env.SEED_ADMIN_EMAIL ?? 'admin@rongtongchuhai.com'
const password = process.env.SEED_ADMIN_PASSWORD
const name = process.env.SEED_ADMIN_NAME ?? '融通出海 管理员'

async function main() {
  if (!password || password.length < 8) {
    throw new Error(
      '未读到有效密码：请在命令前显式传入，例如 SEED_ADMIN_PASSWORD=\'NewPass123!\' npm run set-admin',
    )
  }

  console.log(`[set-admin] email=${email} passwordLength=${password.length}`)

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
      data: {
        email,
        password,
        name,
        // 清掉失败登录次数与锁定，避免「too many failed login attempts」
        loginAttempts: 0,
        lockUntil: null,
      } as never,
    })
    payload.logger.info(`已重置管理员密码并解除锁定：${email}`)
  } else {
    await payload.create({
      collection: 'users',
      data: { email, password, name, role: 'admin' },
    })
    payload.logger.info(`已创建管理员：${email}`)
  }

  // 自检：用刚设置的密码走一次 Payload 登录，确认哈希写入成功
  try {
    await payload.login({ collection: 'users', email, password })
    console.log('[set-admin] 自检登录成功')
  } catch (error) {
    console.error('[set-admin] 自检登录失败，请检查 Users 集合配置：', error)
  }

  process.exit(0)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
