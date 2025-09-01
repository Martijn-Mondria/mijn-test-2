'use client'

import { AuthProvider } from './auth-provider'
import { Toaster } from 'sonner'
import { SWRConfig } from 'swr'
import { swrConfig } from '@/lib/swr/config'

export function RootProvider({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SWRConfig value={swrConfig}>
        {children}
      </SWRConfig>
      <Toaster 
        position="bottom-right"
        richColors
        expand={false}
        duration={4000}
        closeButton
        toastOptions={{
          classNames: {
            error: 'bg-red-50 text-red-900',
            success: 'bg-green-50 text-green-900',
            warning: 'bg-yellow-50 text-yellow-900',
            info: 'bg-blue-50 text-blue-900',
          },
        }}
      />
    </AuthProvider>
  )
}
