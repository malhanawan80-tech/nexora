'use client'

import { Toaster as SonnerToaster } from 'sonner'

export function Toaster() {
  return (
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
  )
}