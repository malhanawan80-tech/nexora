'use client'

import { forwardRef, type ReactNode, type ButtonHTMLAttributes } from 'react'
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

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      magnetic = false,
      ripple = false,
      className = '',
      disabled,
      onClick,
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center font-medium rounded-xl
      transition-all duration-fast ease-spring
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexora-electric-purple focus-visible:ring-offset-2 focus-visible:ring-offset-nexora-black
      disabled:opacity-50 disabled:cursor-not-allowed
      relative overflow-hidden
    `

    const variantStyles = {
      primary: 'bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan text-nexora-white shadow-glow-md hover:shadow-glow-lg',
      secondary: 'bg-nexora-card border border-nexora-border text-nexora-white hover:border-nexora-electric-purple/50 hover:bg-nexora-electric-purple/5',
      ghost: 'bg-transparent text-nexora-white hover:bg-nexora-electric-purple/10',
      outline: 'border-2 border-nexora-electric-purple text-nexora-electric-purple hover:bg-nexora-electric-purple/10',
      destructive: 'bg-gradient-to-r from-nexora-accent-pink to-red-600 text-nexora-white shadow-[0_0_20px_rgba(255,45,149,0.3)] hover:shadow-[0_0_30px_rgba(255,45,149,0.5)]',
      glass: 'glass text-nexora-white border-nexora-electric-purple/30 hover:border-nexora-electric-purple/50 hover:bg-nexora-electric-purple/5',
    }

    const sizeStyles = {
      sm: 'px-4 py-2 text-body-sm gap-1.5',
      md: 'px-6 py-3 text-body-md gap-2',
      lg: 'px-8 py-4 text-body-lg gap-2.5',
      xl: 'px-10 py-5 text-heading-sm gap-3',
      icon: 'p-3',
    }

    const isMagnetic = magnetic && !disabled && !loading
    const isRipple = ripple && !disabled

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled || loading}
        onClick={onClick}
        {...props}
      >
        {loading ? (
          <motion.span
            className="flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </motion.span>
        ) : (
          <>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            <span className="relative z-10 flex-1 text-center">{children}</span>
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
          </>
        )}
        <span
          className={cn(
            'absolute inset-0 transition-opacity duration-fast',
            variant === 'primary' && 'bg-gradient-to-r from-nexora-electric-purple/30 to-nexora-accent-cyan/30',
            variant === 'secondary' && 'bg-nexora-electric-purple/10',
            variant === 'ghost' && 'bg-nexora-electric-purple/10',
            variant === 'outline' && 'bg-nexora-electric-purple/10',
            variant === 'destructive' && 'bg-gradient-to-r from-nexora-accent-pink/30 to-red-600/30',
            variant === 'glass' && 'bg-nexora-electric-purple/10',
          )}
          aria-hidden="true"
        />
      </button>
    )
  }
)

Button.displayName = 'Button'

interface IconButtonProps extends Omit<ButtonProps, 'size' | 'children'> {
  icon: ReactNode
  'aria-label': string
  size?: 'sm' | 'md' | 'lg'
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, 'aria-label': ariaLabel, size = 'md', className = '', ...props }, ref) => {
    const sizeStyles = {
      sm: 'p-2',
      md: 'p-3',
      lg: 'p-4',
    }

    return (
      <Button
        ref={ref}
        size="icon"
        className={cn(sizeStyles[size], 'aspect-square', className)}
        aria-label={ariaLabel}
        {...props}
      >
        {icon}
      </Button>
    )
  }
)

IconButton.displayName = 'IconButton'

interface ButtonGroupProps {
  children: ReactNode
  className?: string
  vertical?: boolean
}

export const ButtonGroup = ({ children, className = '', vertical = false }: ButtonGroupProps) => {
  return (
    <div
      className={cn(
        'inline-flex rounded-xl overflow-hidden',
        vertical ? 'flex-col' : 'flex-row',
        className
      )}
      role="group"
    >
      {children}
    </div>
  )
}