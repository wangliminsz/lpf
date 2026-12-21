import path from 'path'
import { fileURLToPath } from 'url'

import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { DailyBriefs } from './src/collections/DailyBriefs'
import { FeishuGroups } from './src/collections/FeishuGroups'
import { Leads } from './src/collections/Leads'
import { NewsSources } from './src/collections/NewsSources'
import { Posts } from './src/collections/Posts'
import { Media } from './src/collections/Media'
import { Resources } from './src/collections/Resources'
import { SelfTestResults } from './src/collections/SelfTestResults'
import { Users } from './src/collections/Users'
import { Landing } from './src/globals/Landing'
import { Topics } from './src/globals/Topics'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:5173'
const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'

const cosRegion = process.env.COS_REGION ?? ''
const cosBucket = process.env.COS_BUCKET ?? ''
const cosSecretId = process.env.COS_SECRET_ID ?? ''
const cosSecretKey = process.env.COS_SECRET_KEY ?? ''
const cosPublicBase = (process.env.COS_PUBLIC_BASE ?? '').replace(/\/+$/, '')
const cosEnabled = Boolean(cosRegion && cosBucket && cosSecretId && cosSecretKey && cosPublicBase)

export default buildConfig({
  serverURL: serverUrl,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname, 'src'),
    },
    meta: {
      titleSuffix: ' | 融通出海 CMS',
    },
  },
  collections: [Users, Media, Leads, SelfTestResults, Resources, FeishuGroups, NewsSources, DailyBriefs, Posts],
  globals: [Landing, Topics],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? 'meridian-local-development-secret',
  typescript: {
    outputFile: path.resolve(dirname, 'src/payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI ?? 'file:./meridian.db',
    },
  }),
  sharp,
  cors: [frontendUrl],
  csrf: [frontendUrl, serverUrl],
  plugins: cosEnabled
    ? [
        s3Storage({
          collections: {
            media: {
              prefix: 'media',
              disableLocalStorage: false,
              generateFileURL: ({ filename }) => `${cosPublicBase}/media/${filename}`,
            },
          },
          bucket: cosBucket,
          acl: 'public-read',
          config: {
            endpoint: `https://cos.${cosRegion}.myqcloud.com`,
            region: cosRegion,
            forcePathStyle: true,
            credentials: {
              accessKeyId: cosSecretId,
              secretAccessKey: cosSecretKey,
            },
          },
        }),
      ]
    : [],
})
