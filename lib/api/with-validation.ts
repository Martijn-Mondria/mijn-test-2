import { NextRequest, NextResponse } from 'next/server'
import { ZodSchema, ZodError } from 'zod'
import { Handler, ApiError } from './create-handler'

/**
 * Middleware to validate request data with Zod schemas
 * @example
 * const bodySchema = z.object({
 *   name: z.string().min(1),
 *   email: z.string().email()
 * })
 * 
 * export const POST = withValidation({
 *   body: bodySchema
 * })(async (req) => {
 *   const data = await req.json() // Already validated
 *   return NextResponse.json({ data })
 * })
 */
export function withValidation<T = any>(schemas: {
  body?: ZodSchema
  query?: ZodSchema
  params?: ZodSchema
}): (handler: Handler<T>) => Handler<T> {
  return (handler: Handler<T>) => {
    return async (request: NextRequest, context?: any) => {
      try {
        // Validate body if schema provided
        if (schemas.body && ['POST', 'PUT', 'PATCH'].includes(request.method)) {
          const body = await request.json()
          const validated = schemas.body.parse(body)
          
          // Store validated data for handler to use
          (request as any).validatedBody = validated
        }

        // Validate query params if schema provided
        if (schemas.query) {
          const searchParams = request.nextUrl.searchParams
          const queryObject = Object.fromEntries(searchParams.entries())
          const validated = schemas.query.parse(queryObject)
          
          (request as any).validatedQuery = validated
        }

        // Validate route params if schema provided
        if (schemas.params && context?.params) {
          const validated = schemas.params.parse(context.params)
          
          (request as any).validatedParams = validated
        }

        return handler(request, context)
      } catch (error) {
        if (error instanceof ZodError) {
          throw new ApiError(
            'Validation failed: ' + error.errors.map(e => e.message).join(', '),
            400
          )
        }
        throw error
      }
    }
  }
}

/**
 * Helper to get validated data from request
 */
export function getValidatedData<T>(request: NextRequest): {
  body?: T
  query?: Record<string, any>
  params?: Record<string, any>
} {
  return {
    body: (request as any).validatedBody,
    query: (request as any).validatedQuery,
    params: (request as any).validatedParams
  }
}