'use client'

import { motion } from 'framer-motion'
import { useGlitch, useTypewriter } from '@/hooks/useAnimation'
import { useEffect, useState, type ReactNode } from 'react'

type TextTag = 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'

interface GlitchTextProps {
  children: ReactNode
  className?: string
  intensity?: number
  as?: TextTag
  trigger?: 'hover' | 'constant' | 'scroll'
}
export function GlitchText({ children, className = '', intensity = 0.1, as: Component = 'span', trigger = 'constant' }: GlitchTextProps) {
  const text = typeof children === 'string' ? children : String(children)
  const glitchText = useGlitch(text, intensity)
  const [hovered, setHovered] = useState(false)
  return <Component className={className} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>{trigger === 'hover' && !hovered ? text : glitchText}</Component>
}

interface TypewriterTextProps {
  children: ReactNode
  speed?: number
  startDelay?: number
  className?: string
  as?: TextTag
  cursor?: boolean
  cursorChar?: string
  onComplete?: () => void
}
export function TypewriterText({ children, speed = 50, startDelay = 0, className = '', as: Component = 'span', cursor = true, cursorChar = '|', onComplete }: TypewriterTextProps) {
  const text = typeof children === 'string' ? children : String(children)
  const { displayText, isComplete } = useTypewriter(text, speed, startDelay)
  useEffect(() => { if (isComplete) onComplete?.() }, [isComplete, onComplete])
  return <Component className={className}>{displayText}{cursor && !isComplete && <motion.span className="ml-1 inline-block" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }}>{cursorChar}</motion.span>}</Component>
}

interface SplitTextProps {
  children: ReactNode
  className?: string
  as?: TextTag
  splitBy?: 'chars' | 'words' | 'lines'
  stagger?: number
  delay?: number
  duration?: number
  from?: 'opacity' | 'y' | 'x' | 'scale' | 'rotate'
  animateFromStart?: boolean
}
export function SplitText({ children, className = '', as: Component = 'span', splitBy = 'chars', stagger = 0.03, delay = 0, duration = 0.6, from = 'opacity', animateFromStart = true }: SplitTextProps) {
  const text = typeof children === 'string' ? children : String(children)
  const parts = splitBy === 'chars' ? text.split('') : splitBy === 'words' ? text.split(' ') : text.split('\n')
  const initial = { opacity: 0, y: from === 'y' ? '1.2em' : 0, x: from === 'x' ? -20 : 0, scale: from === 'scale' ? 0.8 : 1, rotateX: from === 'rotate' ? -90 : 0 }
  return <Component className={className} style={{ display: 'inline-block' }}>{parts.map((part, index) => <motion.span key={index} initial={animateFromStart ? initial : false} animate={{ opacity: 1, y: 0, x: 0, scale: 1, rotateX: 0 }} transition={{ duration, delay: delay + index * stagger, ease: [0.87, 0, 0.13, 1] }} style={{ display: splitBy === 'chars' ? 'inline-block' : 'inline', marginRight: splitBy === 'words' && index !== parts.length - 1 ? '0.25em' : 0 }}>{part === ' ' ? '\u00a0' : part}</motion.span>)}</Component>
}

interface GradientTextProps {
  children: ReactNode
  className?: string
  as?: TextTag
  gradient?: 'primary' | 'radial' | 'text' | 'custom'
  customGradient?: string
  animated?: boolean
}
export function GradientText({ children, className = '', as: Component = 'span', gradient = 'text', customGradient, animated = false }: GradientTextProps) {
  const gradients = { primary: 'linear-gradient(135deg, #BC13FE 0%, #00F3FF 100%)', radial: 'radial-gradient(ellipse at center, #BC13FE 0%, #0A0A0F 70%)', text: 'linear-gradient(135deg, #FAFAFA 0%, #BC13FE 50%, #00F3FF 100%)' }
  return <Component className={className} style={{ background: customGradient || gradients[gradient as keyof typeof gradients] || gradients.text, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', backgroundSize: animated ? '200% 200%' : '100% 100%', ...(animated ? { animation: 'shimmer 3s linear infinite' } : {}) }}>{children}</Component>
}

interface ShimmerTextProps { children: ReactNode; className?: string; as?: TextTag; speed?: number }
export function ShimmerText({ children, className = '', as: Component = 'span', speed = 2 }: ShimmerTextProps) {
  return <Component className={className} style={{ background: 'linear-gradient(90deg, #FAFAFA 0%, #BC13FE 50%, #00F3FF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', backgroundSize: '200% 100%', animation: `shimmer ${speed}s linear infinite` }}>{children}</Component>
}

interface MarqueeTextProps { children: ReactNode; className?: string; speed?: number; direction?: 'left' | 'right'; pauseOnHover?: boolean; gap?: number }
export function MarqueeText({ children, className = '', speed = 50, direction = 'left', pauseOnHover = true, gap = 4 }: MarqueeTextProps) {
  const text = typeof children === 'string' ? children : String(children)
  const [paused, setPaused] = useState(false)
  return <div className={`overflow-hidden ${className}`} style={{ whiteSpace: 'nowrap' }} onMouseEnter={() => pauseOnHover && setPaused(true)} onMouseLeave={() => setPaused(false)}><motion.div style={{ display: 'flex', width: 'max-content', animation: `marquee ${speed}s linear infinite`, animationDirection: direction === 'right' ? 'reverse' : 'normal', animationPlayState: paused ? 'paused' : 'running' }}>{[text, text, text, text].map((item, index) => <span key={index} style={{ paddingRight: `${gap}rem` }}>{item}</span>)}</motion.div><style jsx>{`@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style></div>
}

export { GradientText as default }
export const RevealChars = SplitText
export const RevealText = SplitText
