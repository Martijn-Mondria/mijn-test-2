import { NextRequest, NextResponse } from 'next/server'
import { Handler } from './create-handler'

interface CacheOptions {
  ttl?: number // Time to live in seconds
  tags?: string[] // Cache tags for invalidation
  revalidate?: number // ISR revalidation time
}

/**
 * Simple cache wrapper for API responses
 * @example
 * export const GET = withCache({
 *   ttl: 60, // Cache for 60 seconds
 *   tags: ['posts']
 * })(async (req) => {
 *   const data = await fetchExpensiveData()
 *   return NextResponse.json({ data })
 * })
 */
export function withCache<T = any>(
  options: CacheOptions = {}
): (handler: Handler<T>) => Handler<T> {
  const { ttl = 60, tags = [], revalidate } = options

  return (handler: Handler<T>) => {
    return async (request: NextRequest, context?: any) => {
      // Skip cache for non-GET requests
      if (request.method !== 'GET') {
        return handler(request, context)
      }

      const response = await handler(request, context)

      // Add cache headers
      response.headers.set(
        'Cache-Control',
        `public, s-maxage=${ttl}, stale-while-revalidate=${ttl * 2}`
      )

      // Add cache tags for Next.js
      if (tags.length > 0) {
        response.headers.set('x-cache-tags', tags.join(','))
      }

      // Add ISR revalidation if specified
      if (revalidate) {
        response.headers.set('x-revalidate', revalidate.toString())
      }

      return response
    }
  }
}

/**
 * Helper to invalidate cache by tags
 * Use this in mutations to clear related caches
 */
export async function invalidateCache(tags: string | string[]) {
  const tagArray = Array.isArray(tags) ? tags : [tags]
  
  // In production, this would call your cache invalidation service
  // For Next.js, you can use revalidateTag from next/cache
  console.log('Invalidating cache tags:', tagArray)
  
  // Example with Next.js 14+:
  // import { revalidateTag } from 'next/cache'
  // tagArray.forEach(tag => revalidateTag(tag))
}