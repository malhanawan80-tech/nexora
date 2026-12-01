'use client'

import { forwardRef, type ReactNode, type ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive' | 'glass'
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon'
  loading?: boolean
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  magnetic?: boolean
  ripple?: boolean
}

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan text-nexora-white shadow-glow-md hover:shadow-glow-lg',
  secondary: 'bg-nexora-card border border-nexora-border text-nexora-white hover:border-nexora-electric-purple/50 hover:bg-nexora-electric-purple/5',
  ghost: 'bg-transparent text-nexora-white hover:bg-nexora-electric-purple/10',
  outline: 'border-2 border-nexora-electric-purple text-nexora-electric-purple hover:bg-nexora-electric-purple/10',
  destructive: 'bg-gradient-to-r from-nexora-accent-pink to-red-600 text-nexora-white',
  glass: 'glass text-nexora-white border-nexora-electric-purple/30 hover:border-nexora-electric-purple/50',
}

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-4 py-2 text-body-sm gap-1.5',
  md: 'px-6 py-3 text-body-md gap-2',
  lg: 'px-8 py-4 text-body-lg gap-2.5',
  xl: 'px-10 py-5 text-heading-sm gap-3',
  icon: 'p-3',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', size = 'md', loading = false, fullWidth = false, leftIcon, rightIcon, className = '', disabled, ...props }, ref) => (
    <button
      ref={ref}
      className={cn('relative inline-flex items-center justify-center overflow-hidden rounded-xl font-medium transition-all duration-fast ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexora-electric-purple focus-visible:ring-offset-2 focus-visible:ring-offset-nexora-black disabled:cursor-not-allowed disabled:opacity-50', variants[variant], sizes[size], fullWidth && 'w-full', className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <motion.span className="flex items-center justify-center" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} aria-label="Loading">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4" /><path className="opacity-75" d="M12 2a10 10 0 0 1 10 10" strokeWidth="4" strokeLinecap="round" /></svg>
        </motion.span>
      ) : <>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span className="relative z-10 flex-1 text-center">{children}</span>
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </>}
    </button>
  )
)
Button.displayName = 'Button'

interface IconButtonProps extends Omit<ButtonProps, 'size' | 'children'> {
  icon: ReactNode
  'aria-label': string
  size?: 'sm' | 'md' | 'lg'
}
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, size = 'md', className = '', ...props }, ref) => (
    <Button ref={ref} size="icon" className={cn({ sm: 'p-2', md: 'p-3', lg: 'p-4' }[size], 'aspect-square', className)} {...props}>{icon}</Button>
  )
)
IconButton.displayName = 'IconButton'

interface ButtonGroupProps {
  children: ReactNode
  className?: string
  vertical?: boolean
}
export function ButtonGroup({ children, className = '', vertical = false }: ButtonGroupProps) {
  return <div className={cn('inline-flex overflow-hidden rounded-xl', vertical ? 'flex-col' : 'flex-row', className)} role="group">{children}</div>
}
