import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { Handler, ApiError } from './create-handler'

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    id: string
    email?: string
    [key: string]: any
  }
}

/**
 * Middleware to protect API routes with authentication
 * @example
 * export const GET = withAuth(async (req) => {
 *   const user = req.user // User is available here
 *   return NextResponse.json({ data: user })
 * })
 */
export function withAuth<T = any>(
  handler: Handler<T>,
  options: {
    requireEmailVerified?: boolean
    allowedRoles?: string[]
  } = {}
): Handler<T> {
  return async (request: NextRequest, context?: any) => {
    try {
      const supabase = await createClient()
      
      // Get session from Supabase
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      
      if (sessionError || !session) {
        throw new ApiError('Unauthorized', 401)
      }

      // Get user details
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      if (userError || !user) {
        throw new ApiError('Unauthorized', 401)
      }

      // Check email verification if required
      if (options.requireEmailVerified && !user.email_confirmed_at) {
        throw new ApiError('Email not verified', 403)
      }

      // Check roles if specified
      if (options.allowedRoles && options.allowedRoles.length > 0) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('user_id', user.id)
          .single()
        
        if (!profile || !options.allowedRoles.includes(profile.role)) {
          throw new ApiError('Insufficient permissions', 403)
        }
      }

      // Add user to request
      (request as any).user = {
        id: user.id,
        email: user.email,
        ...user.user_metadata
      }

      return handler(request, context)
    } catch (error) {
      if (error instanceof ApiError) {
        throw error
      }
      throw new ApiError('Authentication failed', 401)
    }
  }
}

/**
 * Optional auth - doesn't fail if user is not authenticated
 */
export function withOptionalAuth<T = any>(
  handler: Handler<T>
): Handler<T> {
  return async (request: NextRequest, context?: any) => {
    try {
      const supabase = await createClient()
      const { data: { session } } = await supabase.auth.getSession()
      
      if (session) {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          (request as any).user = {
            id: user.id,
            email: user.email,
            ...user.user_metadata
          }
        }
      }
    } catch (error) {
      // Ignore auth errors for optional auth
      console.log('Optional auth check failed:', error)
    }

    return handler(request, context)
  }
}