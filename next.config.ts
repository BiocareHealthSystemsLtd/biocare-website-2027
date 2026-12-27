import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const root = path.dirname(fileURLToPath(import.meta.url))
const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: '/brand/**' },
      { pathname: '/photos/**' },
      { pathname: '/api/media/file/**' },
    ],
    remotePatterns: mediaUrl ? [new URL(`${mediaUrl.replace(/\/$/, '')}/**`)] : [],
  },
  turbopack: { root },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
