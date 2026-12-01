'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { useInView } from '@/hooks/useAnimation'
import { forwardRef, type ReactNode } from 'react'

interface ScrollRevealProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'whileInView' | 'viewport' | 'ref'> {
  children: ReactNode
  delay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  distance?: number
  once?: boolean
}

export const ScrollReveal = forwardRef<HTMLDivElement, ScrollRevealProps>(
  (
    {
      children,
      delay = 0,
      duration = 0.6,
      direction = 'up',
      distance = 40,
      once = true,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const { ref: inViewRef, inView } = useInView(0.1)

    const getInitial = () => {
      switch (direction) {
        case 'up':
          return { opacity: 0, y: distance }
        case 'down':
          return { opacity: 0, y: -distance }
        case 'left':
          return { opacity: 0, x: distance }
        case 'right':
          return { opacity: 0, x: -distance }
      }
    }

    const getAnimate = () => ({ opacity: 1, x: 0, y: 0 })

    return (
      <motion.div
        ref={(el) => {
          inViewRef.current = el
          if (ref && typeof ref === 'object') ref.current = el
          else if (typeof ref === 'function') ref(el)
        }}
        initial={getInitial()}
        animate={inView ? getAnimate() : getInitial()}
        transition={{
          duration,
          delay,
          ease: [0.87, 0, 0.13, 1],
        }}
        className={className}
        style={style}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)

ScrollReveal.displayName = 'ScrollReveal'

interface StaggerContainerProps {
  children: ReactNode
  staggerDelay?: number
  delay?: number
  className?: string
}

export const StaggerContainer = ({
  children,
  staggerDelay = 0.1,
  delay = 0,
  className,
}: StaggerContainerProps) => {
  const { ref, inView } = useInView(0.1)

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: staggerDelay, delayChildren: delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'variants'> {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  distance?: number
}

export const StaggerItem = ({
  children,
  delay = 0,
  direction = 'up',
  distance = 30,
  className,
  style,
  ...props
}: StaggerItemProps) => {
  const getInitial = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: distance }
      case 'down':
        return { opacity: 0, y: -distance }
      case 'left':
        return { opacity: 0, x: distance }
      case 'right':
        return { opacity: 0, x: -distance }
    }
  }

  return (
    <motion.div
      variants={{
        hidden: getInitial(),
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1], delay },
        },
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface RevealTextProps {
  children: ReactNode
  delay?: number
  stagger?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
}

export const RevealText = ({
  children,
  delay = 0,
  stagger = 0.03,
  className,
  as: Component = 'span',
}: RevealTextProps) => {
  const { ref, inView } = useInView(0.1)
  const text = typeof children === 'string' ? children : String(children)
  const words = text.split(' ')

  return (
    <Component ref={ref} className={className} style={{ display: 'inline-block' }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: '1.2em', rotateX: -90 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: '1.2em', rotateX: -90 }}
          transition={{
            duration: 0.6,
            delay: delay + i * stagger,
            ease: [0.87, 0, 0.13, 1],
          }}
          style={{ display: 'inline-block', marginRight: i === words.length - 1 ? 0 : '0.25em' }}
        >
          {word}
        </motion.span>
      ))}
    </Component>
  )
}

interface RevealCharsProps {
  children: ReactNode
  delay?: number
  stagger?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
}

export const RevealChars = ({
  children,
  delay = 0,
  stagger = 0.02,
  className,
  as: Component = 'span',
}: RevealCharsProps) => {
  const { ref, inView } = useInView(0.1)
  const text = typeof children === 'string' ? children : String(children)
  const chars = text.split('')

  return (
    <Component ref={ref} className={className} style={{ display: 'inline-block' }}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: '1.5em', scale: 0.8 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: '1.5em', scale: 0.8 }}
          transition={{
            duration: 0.4,
            delay: delay + i * stagger,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          style={{ display: 'inline-block' }}
        >
          {char === ' ' ? ' ' : char}
        </motion.span>
      ))}
    </Component>
  )
}

interface SlideInProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'animate' | 'transition'> {
  children: ReactNode
  direction?: 'left' | 'right' | 'top' | 'bottom'
  distance?: number | string
  delay?: number
  duration?: number
  trigger?: 'mount' | 'scroll'
}

export const SlideIn = ({
  children,
  direction = 'left',
  distance = '100%',
  delay = 0,
  duration = 0.8,
  trigger = 'mount',
  className,
  style,
  ...props
}: SlideInProps) => {
  const { ref, inView } = useInView(0.1)

  const getInitial = () => {
    switch (direction) {
      case 'left':
        return { x: `-${distance}`, opacity: 0 }
      case 'right':
        return { x: distance, opacity: 0 }
      case 'top':
        return { y: `-${distance}`, opacity: 0 }
      case 'bottom':
        return { y: distance, opacity: 0 }
    }
  }

  const animate = trigger === 'scroll' && !inView ? getInitial() : { x: 0, y: 0, opacity: 1 }

  return (
    <motion.div
      ref={ref}
      initial={getInitial()}
      animate={animate}
      transition={{ duration, delay, ease: [0.87, 0, 0.13, 1] }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface FadeInProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'animate' | 'transition'> {
  children: ReactNode
  delay?: number
  duration?: number
  trigger?: 'mount' | 'scroll'
}

export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.5,
  trigger = 'mount',
  className,
  style,
  ...props
}: FadeInProps) => {
  const { ref, inView } = useInView(0.1)

  const animate = trigger === 'scroll' && !inView ? { opacity: 0 } : { opacity: 1 }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={animate}
      transition={{ duration, delay, ease: [0.87, 0, 0.13, 1] }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface ScaleInProps extends Omit<HTMLMotionProps<'div'>, 'initial' | 'animate' | 'transition'> {
  children: ReactNode
  delay?: number
  duration?: number
  scale?: number
  trigger?: 'mount' | 'scroll'
}

export const ScaleIn = ({
  children,
  delay = 0,
  duration = 0.4,
  scale = 0.9,
  trigger = 'mount',
  className,
  style,
  ...props
}: ScaleInProps) => {
  const { ref, inView } = useInView(0.1)

  const animate = trigger === 'scroll' && !inView ? { opacity: 0, scale } : { opacity: 1, scale: 1 }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale }}
      animate={animate}
      transition={{ duration, delay, ease: [0.34, 1.56, 0.64, 1] }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}