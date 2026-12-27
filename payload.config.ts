import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Brands } from './collections/Brands'
import { Categories } from './collections/Categories'
import { Enquiries } from './collections/Enquiries'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Products } from './collections/Products'
import { Redirects } from './collections/Redirects'
import { Solutions } from './collections/Solutions'
import { Users } from './collections/Users'
import { Company } from './globals/Company'
import { Settings } from './globals/Settings'
import { mediaStorage } from './lib/storage/media'

const root = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: root,
      importMapFile: path.resolve(root, 'app/(payload)/admin/importMap.js'),
    },
    meta: { titleSuffix: ' | Biocare admin' },
  },
  collections: [
    Products,
    Categories,
    Brands,
    Solutions,
    Posts,
    Pages,
    Media,
    Enquiries,
    Redirects,
    Users,
  ],
  globals: [Company, Settings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(root, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || '' },
    migrationDir: path.resolve(root, 'migrations'),
    // The database only ever changes through migrations.
    push: false,
  }),
  sharp,
  plugins: [mediaStorage()],
})
