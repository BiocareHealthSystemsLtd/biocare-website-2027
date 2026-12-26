import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const redisUrl = process.env.UPSTASH_REDIS_REST_URL
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN

// Off until Upstash is set up. Generous, because a whole hospital can share one address.
const limiter =
  redisUrl && redisToken
    ? new Ratelimit({
        redis: new Redis({ url: redisUrl, token: redisToken }),
        limiter: Ratelimit.slidingWindow(8, '10 m'),
        prefix: 'enquiry',
        timeout: 2000,
      })
    : null

export async function tooManyRequests(ip: string): Promise<boolean> {
  if (!limiter) return false
  try {
    return !(await limiter.limit(ip)).success
  } catch {
    console.error('Rate limit check failed; enquiry let through')
    return false
  }
}

/** Asks Cloudflare whether a person filled in the form. Off until Turnstile is set up. */
export async function passesTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(5000),
    })
    const result: { success?: boolean } = await response.json()
    return result.success === true
  } catch {
    console.error('Turnstile check failed')
    return false
  }
}
