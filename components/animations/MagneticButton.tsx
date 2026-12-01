'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { useMagneticEffect } from '@/hooks/useAnimation'
import { forwardRef, type ReactNode } from 'react'

interface MagneticButtonProps extends Omit<HTMLMotionProps<'button'>, 'onMouseMove' | 'onMouseLeave' | 'onMouseEnter'> {
  children: ReactNode
  strength?: number
  className?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  fullWidth?: boolean
}

const variantStyles = {
  primary: 'bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan text-nexora-white shadow-glow-md',
  secondary: 'bg-nexora-card border border-nexora-border text-nexora-white hover:border-nexora-electric-purple/50',
  ghost: 'bg-transparent text-nexora-white hover:bg-nexora-electric-purple/10',
  outline: 'border-2 border-nexora-electric-purple text-nexora-electric-purple hover:bg-nexora-electric-purple/10',
}

const sizeStyles = {
  sm: 'px-4 py-2 text-body-sm',
  md: 'px-6 py-3 text-body-md',
  lg: 'px-8 py-4 text-body-lg',
  xl: 'px-10 py-5 text-heading-sm',
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  (
    {
      children,
      strength = 0.4,
      className = '',
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      disabled,
      onClick,
      ...props
    },
    ref
  ) => {
    const magneticRef = useMagneticEffect<HTMLButtonElement>(strength)
    const combinedRef = (el: HTMLButtonElement | null) => {
      magneticRef.current = el
      if (ref) {
        if (typeof ref === 'function') ref(el)
        else ref.current = el
      }
    }

    const { x, y, rotateX, rotateY } = useMagneticEffect<HTMLButtonElement>(strength)

    return (
      <motion.button
        ref={combinedRef}
        whileTap={{ scale: loading ? 1 : 0.96 }}
        style={{
          transform: `translate3d(${x}px, ${y}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          willChange: 'transform',
        }}
        className={`
          relative inline-flex items-center justify-center font-medium rounded-xl
          transition-all duration-fast ease-spring
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexora-electric-purple focus-visible:ring-offset-2 focus-visible:ring-offset-nexora-black
          disabled:opacity-50 disabled:cursor-not-allowed
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        disabled={disabled || loading}
        onClick={onClick}
        {...props}
      >
        {loading ? (
          <>
            <motion.span
              className="mr-2 h-5 w-5 animate-spin"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </motion.span>
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
        <motion.span
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-nexora-electric-purple/30 to-nexora-accent-cyan/30 opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 200 }}
        />
      </motion.button>
    )
  }
)

MagneticButton.displayName = 'MagneticButton'

interface MagneticCardProps {
  children: ReactNode
  strength?: number
  className?: string
  onClick?: () => void
  hoverScale?: number
  hoverRotate?: boolean
}

export const MagneticCard = ({
  children,
  strength = 0.3,
  className = '',
  onClick,
  hoverScale = 1.02,
  hoverRotate = true,
}: MagneticCardProps) => {
  const magneticRef = useMagneticEffect<HTMLDivElement>(strength)
  const { x, y, rotateX, rotateY } = useMagneticEffect<HTMLDivElement>(strength)

  return (
    <motion.div
      ref={magneticRef}
      style={{
        transform: `translate3d(${x}px, ${y}px, 0) ${hoverRotate ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` : ''} scale(${hoverScale})`,
        willChange: 'transform, box-shadow',
      }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative glass rounded-2xl overflow-hidden transition-all duration-normal ease-expo
        hover:shadow-card-hover
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      <div className="relative z-10">{children}</div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-nexora-electric-purple/10 to-nexora-accent-cyan/10 opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 300 }}
      />
    </motion.div>
  )
}

interface RippleButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  color?: 'purple' | 'cyan' | 'pink' | 'white'
  className?: string
}

export const RippleButton = ({
  children,
  color = 'purple',
  className = '',
  ...props
}: RippleButtonProps) => {
  const [ripple, setRipple] = useState<{ x: number; y: number; size: number } | null>(null)

  const colorMap = {
    purple: 'rgba(188, 19, 254, 0.4)',
    cyan: 'rgba(0, 243, 255, 0.4)',
    pink: 'rgba(255, 45, 149, 0.4)',
    white: 'rgba(250, 250, 250, 0.2)',
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    setRipple({
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
    })
    setTimeout(() => setRipple(null), 600)
  }

  return (
    <button
      className={`
        relative overflow-hidden inline-flex items-center justify-center
        font-medium rounded-xl transition-all duration-fast ease-spring
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexora-electric-purple focus-visible:ring-offset-2 focus-visible:ring-offset-nexora-black
        ${className}
      `}
      onClick={handleClick}
      {...props}
    >
      {ripple && (
        <motion.span
          className="absolute pointer-events-none rounded-full"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
            backgroundColor: colorMap[color],
          }}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  )
}

import { useState } from 'react'