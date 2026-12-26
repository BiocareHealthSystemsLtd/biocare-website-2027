import config from '@payload-config'
import { getPayload } from 'payload'

/** The content database. Without one (GitHub checks) pages are simply empty. */
export const connect = async () => (process.env.DATABASE_URI ? getPayload({ config }) : null)
