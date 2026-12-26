import { s3Storage } from '@payloadcms/storage-s3'

/**
 * Stores Media uploads on Cloudflare R2. Stays off until all four R2 variables are set;
 * until then uploads go to the local media/ folder.
 */
export function r2Storage() {
  const accountId = process.env.R2_ACCOUNT_ID || ''
  const bucket = process.env.R2_BUCKET || ''
  const accessKeyId = process.env.R2_ACCESS_KEY_ID || ''
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || ''
  const publicUrl = (process.env.NEXT_PUBLIC_MEDIA_URL || '').replace(/\/$/, '')

  return s3Storage({
    enabled: Boolean(accountId && bucket && accessKeyId && secretAccessKey),
    // Same database schema with R2 on or off, so migrations never differ.
    alwaysInsertFields: true,
    bucket,
    collections: {
      media: publicUrl
        ? {
            disablePayloadAccessControl: true,
            generateFileURL: ({ filename, prefix }) =>
              [publicUrl, prefix, encodeURIComponent(filename)].filter(Boolean).join('/'),
          }
        : true,
    },
    config: {
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      region: 'auto',
      forcePathStyle: true,
      credentials: { accessKeyId, secretAccessKey },
    },
  })
}
