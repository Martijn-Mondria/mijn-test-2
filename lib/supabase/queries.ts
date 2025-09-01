import { PostgrestFilterBuilder } from '@supabase/postgrest-js'
import { createClient } from './server'

/**
 * Common query patterns and helpers for Supabase operations
 */

export interface PaginationParams {
  page?: number
  limit?: number
}

export interface SortParams {
  column: string
  ascending?: boolean
}

export interface FilterParams {
  column: string
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'like' | 'ilike' | 'in'
  value: any
}

/**
 * Apply pagination to a query
 * @example
 * const { data, count } = await applyPagination(
 *   supabase.from('posts').select('*', { count: 'exact' }),
 *   { page: 1, limit: 10 }
 * )
 */
export function applyPagination<T>(
  query: PostgrestFilterBuilder<any, any, T>,
  { page = 1, limit = 10 }: PaginationParams
) {
  const from = (page - 1) * limit
  const to = from + limit - 1
  
  return query.range(from, to)
}

/**
 * Apply sorting to a query
 * @example
 * const { data } = await applySort(
 *   supabase.from('posts').select('*'),
 *   { column: 'created_at', ascending: false }
 * )
 */
export function applySort<T>(
  query: PostgrestFilterBuilder<any, any, T>,
  { column, ascending = true }: SortParams
) {
  return query.order(column, { ascending })
}

/**
 * Apply multiple filters to a query
 * @example
 * const { data } = await applyFilters(
 *   supabase.from('posts').select('*'),
 *   [
 *     { column: 'status', operator: 'eq', value: 'published' },
 *     { column: 'author_id', operator: 'eq', value: userId }
 *   ]
 * )
 */
export function applyFilters<T>(
  query: PostgrestFilterBuilder<any, any, T>,
  filters: FilterParams[]
) {
  let filteredQuery = query
  
  for (const filter of filters) {
    switch (filter.operator) {
      case 'eq':
        filteredQuery = filteredQuery.eq(filter.column, filter.value)
        break
      case 'neq':
        filteredQuery = filteredQuery.neq(filter.column, filter.value)
        break
      case 'gt':
        filteredQuery = filteredQuery.gt(filter.column, filter.value)
        break
      case 'gte':
        filteredQuery = filteredQuery.gte(filter.column, filter.value)
        break
      case 'lt':
        filteredQuery = filteredQuery.lt(filter.column, filter.value)
        break
      case 'lte':
        filteredQuery = filteredQuery.lte(filter.column, filter.value)
        break
      case 'like':
        filteredQuery = filteredQuery.like(filter.column, filter.value)
        break
      case 'ilike':
        filteredQuery = filteredQuery.ilike(filter.column, filter.value)
        break
      case 'in':
        filteredQuery = filteredQuery.in(filter.column, filter.value)
        break
    }
  }
  
  return filteredQuery
}

/**
 * Get paginated results with total count
 */
export async function getPaginatedData<T = any>(
  table: string,
  {
    page = 1,
    limit = 10,
    sort,
    filters = [],
    select = '*'
  }: {
    page?: number
    limit?: number
    sort?: SortParams
    filters?: FilterParams[]
    select?: string
  } = {}
) {
  const supabase = createClient()
  
  let query = supabase
    .from(table)
    .select(select, { count: 'exact' })
  
  // Apply filters
  if (filters.length > 0) {
    query = applyFilters(query, filters)
  }
  
  // Apply sorting
  if (sort) {
    query = applySort(query, sort)
  }
  
  // Apply pagination
  query = applyPagination(query, { page, limit })
  
  const { data, error, count } = await query
  
  if (error) throw error
  
  return {
    data,
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit)
    }
  }
}