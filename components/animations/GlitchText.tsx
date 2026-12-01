'use client'

import { motion } from 'framer-motion'
import { useGlitch, useTypewriter } from '@/hooks/useAnimation'
import { forwardRef, type ReactNode } from 'react'

interface GlitchTextProps {
  children: ReactNode
  className?: string
  intensity?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  trigger?: 'hover' | 'constant' | 'scroll'
}

export const GlitchText = forwardRef<HTMLElement, GlitchTextProps>(
  ({ children, className = '', intensity = 0.1, as: Component = 'span', trigger = 'constant' }, ref) => {
    const text = typeof children === 'string' ? children : String(children)
    const glitchText = useGlitch(text, intensity)
    const [hovered, setHovered] = useState(false)

    if (trigger === 'hover') {
      return (
        <Component
          ref={ref}
          className={className}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {hovered ? glitchText : text}
        </Component>
      )
    }

    return <Component ref={ref} className={className}>{glitchText}</Component>
  }
)

GlitchText.displayName = 'GlitchText'

import { useState } from 'react'

interface TypewriterTextProps {
  children: ReactNode
  speed?: number
  startDelay?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  cursor?: boolean
  cursorChar?: string
  onComplete?: () => void
}

export const TypewriterText = forwardRef<HTMLElement, TypewriterTextProps>(
  (
    {
      children,
      speed = 50,
      startDelay = 0,
      className = '',
      as: Component = 'span',
      cursor = true,
      cursorChar = '|',
      onComplete,
    },
    ref
  ) => {
    const text = typeof children === 'string' ? children : String(children)
    const { displayText, isComplete } = useTypewriter(text, speed, startDelay)

    useEffect(() => {
      if (isComplete && onComplete) onComplete()
    }, [isComplete, onComplete])

    return (
      <Component ref={ref} className={className}>
        {displayText}
        {cursor && !isComplete && (
          <motion.span
            className="ml-1 inline-block"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {cursorChar}
          </motion.span>
        )}
      </Component>
    )
  }
)

TypewriterText.displayName = 'TypewriterText'

import { useEffect } from 'react'

interface SplitTextProps {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  splitBy?: 'chars' | 'words' | 'lines'
  stagger?: number
  delay?: number
  duration?: number
  from?: 'opacity' | 'y' | 'x' | 'scale' | 'rotate'
  animateFromStart?: boolean
}

export const SplitText = ({
  children,
  className = '',
  as: Component = 'span',
  splitBy = 'chars',
  stagger = 0.03,
  delay = 0,
  duration = 0.6,
  from = 'opacity',
  animateFromStart = true,
}: SplitTextProps) => {
  const text = typeof children === 'string' ? children : String(children)

  let split: string[]
  if (splitBy === 'chars') split = text.split('')
  else if (splitBy === 'words') split = text.split(' ')
  else split = text.split('\n')

  const initialVariants = {
    opacity: { opacity: 0 },
    y: { opacity: 0, y: '1.2em' },
    x: { opacity: 0, x: -20 },
    scale: { opacity: 0, scale: 0.8 },
    rotate: { opacity: 0, rotateX: -90 },
  }

  const animateVariants = {
    opacity: { opacity: 1 },
    y: { opacity: 1, y: 0 },
    x: { opacity: 1, x: 0 },
    scale: { opacity: 1, scale: 1 },
    rotate: { opacity: 1, rotateX: 0 },
  }

  return (
    <Component className={className} style={{ display: 'inline-block' }}>
      {split.map((part, i) => (
        <motion.span
          key={i}
          initial={animateFromStart ? initialVariants[from] : animateVariants[from]}
          animate={animateVariants[from]}
          transition={{
            duration,
            delay: delay + i * stagger,
            ease: [0.87, 0, 0.13, 1],
          }}
          style={{
            display: splitBy === 'chars' ? 'inline-block' : 'inline',
            marginRight: splitBy === 'words' && i !== split.length - 1 ? '0.25em' : 0,
          }}
        >
          {part === ' ' ? ' ' : part}
        </motion.span>
      ))}
    </Component>
  )
}

interface GradientTextProps {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  gradient?: 'primary' | 'radial' | 'text' | 'custom'
  customGradient?: string
  animated?: boolean
}

export const GradientText = ({
  children,
  className = '',
  as: Component = 'span',
  gradient = 'text',
  customGradient,
  animated = false,
}: GradientTextProps) => {
  const gradients = {
    primary: 'linear-gradient(135deg, #BC13FE 0%, #00F3FF 100%)',
    radial: 'radial-gradient(ellipse at center, #BC13FE 0%, #0A0A0F 70%)',
    text: 'linear-gradient(135deg, #FAFAFA 0%, #BC13FE 50%, #00F3FF 100%)',
  }

  const gradientValue = customGradient || gradients[gradient]

  return (
    <Component
      className={className}
      style={{
        background: gradientValue,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        backgroundSize: animated ? '200% 200%' : '100% 100%',
        ...(animated && {
          animation: 'shimmer 3s linear infinite',
        }),
      }}
    >
      {children}
    </Component>
  )
}

interface ShimmerTextProps {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  speed?: number
}

export const ShimmerText = ({
  children,
  className = '',
  as: Component = 'span',
  speed = 2,
}: ShimmerTextProps) => {
  return (
    <Component
      className={className}
      style={{
        background: 'linear-gradient(90deg, #FAFAFA 0%, #BC13FE 50%, #00F3FF 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        backgroundSize: '200% 100%',
        animation: `shimmer ${speed}s linear infinite`,
      }}
    >
      {children}
    </Component>
  )
}

interface MarqueeTextProps {
  children: ReactNode
  className?: string
  speed?: number
  direction?: 'left' | 'right'
  pauseOnHover?: boolean
  gap?: number
}

export const MarqueeText = ({
  children,
  className = '',
  speed = 50,
  direction = 'left',
  pauseOnHover = true,
  gap = 4,
}: MarqueeTextProps) => {
  const text = typeof children === 'string' ? children : String(children)
  const [items, setItems] = useState<string[]>([text, text, text, text])

  return (
    <div className={`overflow-hidden ${className}`} style={{ whiteSpace: 'nowrap' }}>
      <motion.div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `marquee ${speed}s linear infinite`,
          animationDirection: direction === 'right' ? 'reverse' : 'normal',
          animationPlayState: pauseOnHover ? 'paused' : 'running',
        }}
        onMouseEnter={() => pauseOnHover && setItems(items)}
        onMouseLeave={() => pauseOnHover && setItems(items)}
      >
        {items.map((item, i) => (
          <span key={i} style={{ paddingRight: `${gap}rem` }}>
            {item}
          </span>
        ))}
      </motion.div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

import { useState } from 'react'