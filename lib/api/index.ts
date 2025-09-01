/**
 * API Infrastructure Exports
 * 
 * Example usage in /app/api/posts/route.ts:
 * 
 * import { createHandler, withAuth, withValidation } from '@/lib/api'
 * import { z } from 'zod'
 * 
 * const postSchema = z.object({
 *   title: z.string().min(1),
 *   content: z.string(),
 *   published: z.boolean().optional()
 * })
 * 
 * export const { GET, POST } = createHandler({
 *   GET: withCache({ ttl: 300 })(async (req) => {
 *     const posts = await getPosts()
 *     return successResponse(posts)
 *   }),
 *   
 *   POST: withAuth(
 *     withValidation({ body: postSchema })(async (req) => {
 *       const { body } = getValidatedData(req)
 *       const post = await createPost(body)
 *       await invalidateCache('posts')
 *       return successResponse(post, 'Post created successfully')
 *     })
 *   )
 * })
 */

export { 
    createHandler, 
    ApiError,
    successResponse,
    errorResponse,
    type Handler,
    type ApiResponse,
    type RouteHandler
  } from './create-handler'
  
  export { 
    withAuth,
    withOptionalAuth,
    type AuthenticatedRequest
  } from './with-auth'
  
  export { 
    withValidation,
    getValidatedData
  } from './with-validation'
  
  export { 
    withCache,
    invalidateCache
  } from './with-cache'