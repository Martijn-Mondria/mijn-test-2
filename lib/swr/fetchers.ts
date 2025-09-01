// API Route fetcher
export const fetcher = async (url: string) => {
  const res = await fetch(url)
  
  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.')
    throw error
  }
  
  return res.json()
}

// Supabase direct fetcher
import { createClient } from '@/lib/supabase/client'

export const supabaseFetcher = async (table: string, query?: string) => {
  const supabase = createClient()
  
  let request = supabase.from(table).select(query || '*')
  
  const { data, error } = await request
  
  if (error) throw error
  return data
}
