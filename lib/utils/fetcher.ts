import { createClient } from '@/lib/supabase/client'

/**
 * SWR fetcher function with Supabase auth
 * Automatically includes authentication headers
 */
export async function fetcher<T = any>(url: string): Promise<T> {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()
  
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(session?.access_token && {
        'Authorization': `Bearer ${session.access_token}`
      })
    },
  })
  
  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || `Error ${response.status}: ${response.statusText}`)
  }
  
  return response.json()
}

/**
 * Fetcher with options for POST/PUT/DELETE requests
 */
export async function fetcherWithOptions<T = any>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
      ...(session?.access_token && {
        'Authorization': `Bearer ${session.access_token}`
      })
    },
  })
  
  if (!response.ok) {
    const error = await response.text()
    throw new Error(error || `Error ${response.status}: ${response.statusText}`)
  }
  
  return response.json()
}