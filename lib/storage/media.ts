import { s3Storage } from '@payloadcms/storage-s3'

/** Backblaze names its region in the address: s3.eu-central-003.backblazeb2.com. R2 uses "auto". */
export const storageRegion = (endpoint: string) =>
  endpoint.match(/s3\.([a-z0-9-]+)\.backblazeb2\.com/)?.[1] ?? 'auto'

export const storageEndpoint = (value = '') => {
  const address = value.trim().replace(/\/+$/, '')
  return !address || /^https?:\/\//.test(address) ? address : `https://${address}`
}

/**
 * Stores Media uploads on Backblaze B2, or any service that speaks S3. Stays off until all four
 * STORAGE_ variables are set; until then uploads go to the local media/ folder.
 * The bucket can be private: the site serves the files itself unless NEXT_PUBLIC_MEDIA_URL is set.
 */
export function mediaStorage() {
  const endpoint = storageEndpoint(process.env.STORAGE_ENDPOINT)
  const bucket = process.env.STORAGE_BUCKET || ''
  const accessKeyId = process.env.STORAGE_KEY_ID || ''
  const secretAccessKey = process.env.STORAGE_SECRET_KEY || ''
  const publicUrl = (process.env.NEXT_PUBLIC_MEDIA_URL || '').replace(/\/$/, '')

  return s3Storage({
    enabled: Boolean(endpoint && bucket && accessKeyId && secretAccessKey),
    // Same database schema with storage on or off, so migrations never differ.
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
      endpoint: endpoint || undefined,
      region: storageRegion(endpoint),
      forcePathStyle: true,
      credentials: { accessKeyId, secretAccessKey },
      // Not every S3 service accepts the extra checksums Amazon's library adds by default.
      requestChecksumCalculation: 'WHEN_REQUIRED',
      responseChecksumValidation: 'WHEN_REQUIRED',
    },
  })
}
