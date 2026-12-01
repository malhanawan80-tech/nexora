'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState, type ReactNode } from 'react'
import { Toaster as SonnerToaster } from 'sonner'
import { ThemeProvider } from 'next-themes'

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            gcTime: 10 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        {children}
        <SonnerToaster
          position="top-right"
          theme="dark"
          className="glass-strong border-nexora-border"
          toastOptions={{
            className: 'glass-strong border-nexora-border',
            style: { background: 'var(--nexora-glass-bg)', color: 'var(--nexora-white)' },
            duration: 4000,
          }}
        />
        <ReactQueryDevtools initialIsOpen={false} />
      </ThemeProvider>
    </QueryClientProvider>
  )
}