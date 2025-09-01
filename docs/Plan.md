🎨 UI Components Foundation
Radix UI Setup
bash📁 /components/ui/
├── button.tsx        # Via App Factory patterns
├── dialog.tsx        # Voor modals
├── dropdown.tsx      # Menu's
├── toast.tsx         # Notifications
├── form.tsx          # Form components
└── command.tsx       # Command palette basis
Je App Factory gebruikt dit al, dus generiek.
Icons Setup
typescript// components/icons/index.ts - GENERIEK
export * from 'lucide-react'
export { default as Spinner } from './spinner'
🔄 Data Fetching Patterns
SWR Configuration
typescript// lib/swr/config.ts - GENERIEK
import { SWRConfig } from 'swr'
import { fetcher } from '@/lib/utils/fetcher'

export const swrConfig = {
  fetcher,
  revalidateOnFocus: false,
  dedupingInterval: 5000,
}
✅ Validation Setup
Zod Schemas Base
typescript// lib/validations/base.ts - GENERIEK
import { z } from 'zod'

export const emailSchema = z.string().email()
export const uuidSchema = z.string().uuid()
export const paginationSchema = z.object({
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
})
📝 Type Definitions
typescript// types/index.ts - GENERIEK
export type ApiResponse<T> = {
  data?: T
  error?: string
  status: number
}

export type PaginatedResponse<T> = {
  items: T[]
  total: number
  page: number
  totalPages: number
}
🎯 Error Handling
typescript// lib/errors/index.ts - GENERIEK
export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message)
  }
}

// components/error-boundary.tsx - GENERIEK
📊 Monitoring & Analytics
typescript// lib/analytics/index.ts - GENERIEK (structure)
export const analytics = {
  track: (event: string, properties?: any) => {
    // Vercel Analytics, Posthog, etc.
  },
  page: (name: string) => {
    // Page views
  }
}
🔐 Security Middleware
typescript// middleware/security.ts - GENERIEK
export const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
}

// middleware/rate-limit.ts - GENERIEK
📁 File Structure Patterns
bash# .vscode/settings.json - GENERIEK
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "files.exclude": {
    "**/.git": true,
    "**/.next": true
  }
}

# .prettierrc - GENERIEK
# .eslintrc.json - GENERIEK
# tsconfig.json - GENERIEK (met je stricte settings)
🚀 Deployment Config
json// vercel.json - GENERIEK template
{
  "functions": {
    "app/api/*": {
      "maxDuration": 30
    }
  }
}
📄 Standard Pages Structure
typescript// app/not-found.tsx - GENERIEK
// app/error.tsx - GENERIEK  
// app/loading.tsx - GENERIEK
// app/robots.ts - GENERIEK
// app/sitemap.ts - GENERIEK