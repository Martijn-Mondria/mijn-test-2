import { NextRequest, NextResponse } from 'next/server'
import { ZodSchema, ZodError } from 'zod'

export type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

export interface RouteHandler<T = any> {
  GET?: Handler<T>
  POST?: Handler<T>
  PUT?: Handler<T>
  DELETE?: Handler<T>
  PATCH?: Handler<T>
}

export type Handler<T = any> = (
  request: NextRequest,
  context?: any
) => Promise<NextResponse<ApiResponse<T>>>

export interface ApiResponse<T = any> {
  data?: T
  error?: string
  errors?: Record<string, string[]>
  message?: string
  status?: number
}

/**
 * Creates a standardized API handler with error handling
 * @example
 * export const { GET, POST } = createHandler({
 *   GET: async (req) => {
 *     return NextResponse.json({ data: { message: 'Hello' } })
 *   },
 *   POST: withAuth(async (req) => {
 *     const body = await req.json()
 *     return NextResponse.json({ data: body })
 *   })
 * })
 */
export function createHandler<T = any>(handlers: RouteHandler<T>) {
  const wrappedHandlers: Record<string, Handler<T>> = {}

  for (const [method, handler] of Object.entries(handlers)) {
    if (!handler) continue

    wrappedHandlers[method] = async (
      request: NextRequest,
      context?: any
    ): Promise<NextResponse<ApiResponse<T>>> => {
      try {
        // Add request ID for tracing
        const requestId = crypto.randomUUID()
        request.headers.set('x-request-id', requestId)

        // Log request (in production, use proper logging service)
        console.log(`[${method}] ${request.url} - Request ID: ${requestId}`)

        // Execute handler
        const response = await handler(request, context)
        
        // Add CORS headers if needed
        response.headers.set('x-request-id', requestId)
        
        return response
      } catch (error) {
        console.error(`[${method}] ${request.url} - Error:`, error)
        
        // Handle Zod validation errors
        if (error instanceof ZodError) {
          return NextResponse.json(
            {
              error: 'Validation failed',
              errors: error.flatten().fieldErrors,
              status: 400
            },
            { status: 400 }
          )
        }

        // Handle known API errors
        if (error instanceof ApiError) {
          return NextResponse.json(
            {
              error: error.message,
              status: error.status
            },
            { status: error.status }
          )
        }

        // Handle unknown errors
        const message = error instanceof Error ? error.message : 'Internal server error'
        return NextResponse.json(
          {
            error: message,
            status: 500
          },
          { status: 500 }
        )
      }
    }
  }

  return wrappedHandlers
}

/**
 * Custom API Error class
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number = 500
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/**
 * Helper to create consistent success responses
 */
export function successResponse<T>(data: T, message?: string): NextResponse<ApiResponse<T>> {
  return NextResponse.json({
    data,
    message,
    status: 200
  })
}

/**
 * Helper to create consistent error responses
 */
export function errorResponse(
  error: string,
  status: number = 400
): NextResponse<ApiResponse<never>> {
  return NextResponse.json(
    {
      error,
      status
    },
    { status }
  )
}