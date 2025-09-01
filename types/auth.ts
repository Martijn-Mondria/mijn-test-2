export interface User {
    id: string
    email: string
    email_confirmed_at?: string
    created_at: string
    updated_at: string
    user_metadata?: Record<string, any>
  }
  
  export interface Profile {
    id: string
    user_id: string
    full_name: string | null
    avatar_url: string | null
    bio?: string | null
    website?: string | null
    created_at: string
    updated_at: string
  }
  
  export interface Session {
    access_token: string
    refresh_token: string
    expires_in: number
    expires_at?: number
    token_type: string
    user: User
  }
  
  export interface SignInCredentials {
    email: string
    password: string
  }
  
  export interface SignUpData extends SignInCredentials {
    full_name?: string
    metadata?: Record<string, any>
  }
  
  export type SocialProvider = 'google' | 'github' | 'twitter' | 'facebook'
  
  export interface AuthState {
    user: User | null
    session: Session | null
    loading: boolean
    error: string | null
  }