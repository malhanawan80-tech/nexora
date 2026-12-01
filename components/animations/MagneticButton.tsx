'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'
import { useMagneticEffect } from '@/hooks/useAnimation'
import { forwardRef, useRef, useState, type ReactNode } from 'react'

interface MagneticButtonProps extends Omit<HTMLMotionProps<'button'>, 'onMouseMove' | 'onMouseLeave' | 'onMouseEnter'> {
  children: ReactNode
  strength?: number
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  fullWidth?: boolean
}

const variants = {
  primary: 'bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan text-nexora-white shadow-glow-md',
  secondary: 'bg-nexora-card border border-nexora-border text-nexora-white hover:border-nexora-electric-purple/50',
  ghost: 'bg-transparent text-nexora-white hover:bg-nexora-electric-purple/10',
  outline: 'border-2 border-nexora-electric-purple text-nexora-electric-purple hover:bg-nexora-electric-purple/10',
}
const sizes = { sm: 'px-4 py-2 text-body-sm', md: 'px-6 py-3 text-body-md', lg: 'px-8 py-4 text-body-lg', xl: 'px-10 py-5 text-heading-sm' }

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ children, strength = 0.4, className = '', variant = 'primary', size = 'md', loading = false, fullWidth = false, disabled, ...props }, forwardedRef) => {
    const elementRef = useRef<HTMLButtonElement>(null)
    const { x, y, rotateX, rotateY } = useMagneticEffect(elementRef, strength)
    const setRef = (element: HTMLButtonElement | null) => {
      elementRef.current = element
      if (typeof forwardedRef === 'function') forwardedRef(element)
      else if (forwardedRef) forwardedRef.current = element
    }

    return (
      <motion.button
        ref={setRef}
        whileTap={{ scale: loading ? 1 : 0.96 }}
        style={{ transform: `translate3d(${x}px, ${y}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`, willChange: 'transform' }}
        className={`relative inline-flex items-center justify-center rounded-xl font-medium transition-all duration-fast ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexora-electric-purple focus-visible:ring-offset-2 focus-visible:ring-offset-nexora-black disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? 'Loading…' : children}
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
export function MagneticCard({ children, strength = 0.3, className = '', onClick, hoverScale = 1.02, hoverRotate = true }: MagneticCardProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const { x, y, rotateX, rotateY } = useMagneticEffect(elementRef, strength)
  return (
    <motion.div ref={elementRef} style={{ transform: `translate3d(${x}px, ${y}px, 0) ${hoverRotate ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` : ''} scale(${hoverScale})`, willChange: 'transform, box-shadow' }} whileTap={{ scale: 0.98 }} className={`relative glass rounded-2xl overflow-hidden transition-all duration-normal ease-expo hover:shadow-card-hover ${onClick ? 'cursor-pointer' : ''} ${className}`} onClick={onClick}>
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

interface RippleButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  color?: 'purple' | 'cyan' | 'pink' | 'white'
  className?: string
}
export function RippleButton({ children, color = 'purple', className = '', onClick, ...props }: RippleButtonProps) {
  const [ripple, setRipple] = useState<{ x: number; y: number; size: number } | null>(null)
  const colors = { purple: 'rgba(188, 19, 254, 0.4)', cyan: 'rgba(0, 243, 255, 0.4)', pink: 'rgba(255, 45, 149, 0.4)', white: 'rgba(250, 250, 250, 0.2)' }
  return (
    <motion.button
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-xl font-medium ${className}`}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height) * 2
        setRipple({ x: event.clientX - rect.left - size / 2, y: event.clientY - rect.top - size / 2, size })
        window.setTimeout(() => setRipple(null), 600)
        onClick?.(event)
      }}
      {...props}
    >
      {ripple && <motion.span className="pointer-events-none absolute rounded-full" style={{ left: ripple.x, top: ripple.y, width: ripple.size, height: ripple.size, backgroundColor: colors[color] }} initial={{ scale: 0, opacity: 0.5 }} animate={{ scale: 1, opacity: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} />}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
