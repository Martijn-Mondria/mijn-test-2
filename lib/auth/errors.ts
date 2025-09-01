export enum AuthErrorCode {
    INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
    USER_NOT_FOUND = 'USER_NOT_FOUND',
    EMAIL_NOT_VERIFIED = 'EMAIL_NOT_VERIFIED',
    WEAK_PASSWORD = 'WEAK_PASSWORD',
    EMAIL_TAKEN = 'EMAIL_TAKEN',
    NETWORK_ERROR = 'NETWORK_ERROR',
    UNKNOWN_ERROR = 'UNKNOWN_ERROR',
  }
  
  export class AuthError extends Error {
    constructor(
      public code: AuthErrorCode,
      message: string
    ) {
      super(message)
      this.name = 'AuthError'
    }
  }
  
  /**
   * Parse Supabase auth errors into user-friendly messages
   */
  export function parseAuthError(error: any): string {
    if (!error) return 'An unknown error occurred'
  
    const message = error.message?.toLowerCase() || ''
  
    if (message.includes('invalid login')) {
      return 'Invalid email or password'
    }
    
    if (message.includes('email not confirmed')) {
      return 'Please verify your email before signing in'
    }
    
    if (message.includes('user already registered')) {
      return 'An account with this email already exists'
    }
    
    if (message.includes('password')) {
      return 'Password does not meet requirements'
    }
    
    if (message.includes('network')) {
      return 'Network error. Please check your connection'
    }
  
    return error.message || 'An error occurred during authentication'
  }