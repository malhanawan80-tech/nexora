'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useReducedMotion } from '@/store/uiStore'

export function useScrollY() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollY
}

export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const elementRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setIsIntersecting(true)
      return
    }

    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1, rootMargin: '50px', ...options }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin, reducedMotion])

  return { ref: elementRef, isIntersecting }
}

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return position
}

export function useElementPosition(elementRef: React.RefObject<HTMLElement>) {
  const [position, setPosition] = useState({ x: 0, y: 0, width: 0, height: 0 })

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const updatePosition = () => {
      const rect = element.getBoundingClientRect()
      setPosition({
        x: rect.left + window.scrollX,
        y: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
      })
    }

    updatePosition()
    window.addEventListener('scroll', updatePosition, { passive: true })
    window.addEventListener('resize', updatePosition, { passive: true })

    return () => {
      window.removeEventListener('scroll', updatePosition)
      window.removeEventListener('resize', updatePosition)
    }
  }, [elementRef])

  return position
}

export function useParallax(speed: number = 0.5) {
  const scrollY = useScrollY()
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return 0
  return scrollY * speed
}

export function useStaggeredAnimation(
  itemCount: number,
  baseDelay: number = 0.1,
  startDelay: number = 0
) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return Array.from({ length: itemCount }, (_, i) => ({
      delay: 0,
      duration: 0,
    }))
  }

  return Array.from({ length: itemCount }, (_, i) => ({
    delay: startDelay + i * baseDelay,
    duration: 0.4,
  }))
}

export function useSpring(initialValue: number = 0, stiffness = 100, damping = 20) {
  const [value, setValue] = useState(initialValue)
  const [velocity, setVelocity] = useState(0)
  const targetRef = useRef(initialValue)
  const frameRef = useRef<number>()

  const animate = useCallback(() => {
    const displacement = targetRef.current - value
    const springForce = displacement * stiffness
    const dampingForce = velocity * damping
    const acceleration = springForce - dampingForce
    const newVelocity = velocity + acceleration * 0.016
    const newValue = value + newVelocity * 0.016

    setVelocity(newVelocity)
    setValue(newValue)

    if (Math.abs(newVelocity) > 0.01 || Math.abs(displacement) > 0.01) {
      frameRef.current = requestAnimationFrame(animate)
    }
  }, [value, velocity, stiffness, damping])

  const setTarget = useCallback((target: number) => {
    targetRef.current = target
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(animate)
  }, [animate])

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return [value, setTarget] as const
}

export function useMagneticEffect(
  elementRef: React.RefObject<HTMLElement>,
  strength: number = 0.3
) {
  const mousePosition = useMousePosition()
  const elementPosition = useElementPosition(elementRef)
  const reducedMotion = useReducedMotion()
  const [transform, setTransform] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 })

  useEffect(() => {
    if (reducedMotion) return

    const element = elementRef.current
    if (!element) return

    const frame = requestAnimationFrame(function update() {
      const centerX = elementPosition.x + elementPosition.width / 2
      const centerY = elementPosition.y + elementPosition.height / 2

      const deltaX = mousePosition.x - centerX
      const deltaY = mousePosition.y - centerY

      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
      const maxDistance = Math.max(elementPosition.width, elementPosition.height) * 1.5

      if (distance < maxDistance) {
        const factor = strength * (1 - distance / maxDistance)
        const x = deltaX * factor
        const y = deltaY * factor
        const rotateX = -(deltaY / maxDistance) * 10 * factor
        const rotateY = (deltaX / maxDistance) * 10 * factor

        setTransform({ x, y, rotateX, rotateY })
      } else {
        setTransform({ x: 0, y: 0, rotateX: 0, rotateY: 0 })
      }

      frameRef.current = requestAnimationFrame(update)
    })

    return () => cancelAnimationFrame(frame)
  }, [mousePosition, elementPosition, strength, reducedMotion, elementRef])

  return transform
}

const frameRef = { current: 0 }

export function useCounter(
  end: number,
  duration: number = 2000,
  startOnView: boolean = true
) {
  const [count, setCount] = useState(0)
  const { ref, isIntersecting } = useIntersectionObserver()
  const reducedMotion = useReducedMotion()
  const startedRef = useRef(false)

  useEffect(() => {
    if (reducedMotion) {
      setCount(end)
      return
    }

    if (startOnView && !isIntersecting) return
    if (startedRef.current) return
    startedRef.current = true

    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      setCount(Math.floor(easedProgress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, isIntersecting, startOnView, reducedMotion])

  return { ref, count }
}

export function useTypewriter(
  text: string,
  speed: number = 50,
  startDelay: number = 0
) {
  const [displayText, setDisplayText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setDisplayText(text)
      setIsComplete(true)
      return
    }

    let currentIndex = 0
    const timeoutId = setTimeout(() => {
      const intervalId = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayText(text.slice(0, currentIndex + 1))
          currentIndex++
        } else {
          clearInterval(intervalId)
          setIsComplete(true)
        }
      }, speed)

      return () => clearInterval(intervalId)
    }, startDelay)

    return () => clearTimeout(timeoutId)
  }, [text, speed, startDelay, reducedMotion])

  return { displayText, isComplete }
}

export function useGlitch(text: string, intensity: number = 0.1) {
  const [glitchText, setGlitchText] = useState(text)
  const reducedMotion = useReducedMotion()
  const intervalRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (reducedMotion || intensity === 0) return

    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?'
    let glitching = false

    const startGlitch = () => {
      if (glitching) return
      glitching = true

      const duration = 100 + Math.random() * 200
      const startTime = Date.now()

      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime
        if (elapsed > duration) {
          setGlitchText(text)
          glitching = false
          clearInterval(intervalRef.current!)

          // Schedule next glitch
          setTimeout(startGlitch, 2000 + Math.random() * 5000)
          return
        }

        let result = ''
        for (const char of text) {
          if (Math.random() < intensity) {
            result += glitchChars[Math.floor(Math.random() * glitchChars.length)]
          } else {
            result += char
          }
        }
        setGlitchText(result)
      }, 50)
    }

    const timeout = setTimeout(startGlitch, 1000 + Math.random() * 3000)
    return () => {
      clearTimeout(timeout)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [text, intensity, reducedMotion])

  return glitchText
}

export function useScrollProgress() {
  const scrollY = useScrollY()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    if (docHeight > 0) {
      setProgress(Math.min(scrollY / docHeight, 1))
    }
  }, [scrollY])

  return progress
}

export function useInView(threshold = 0.1) {
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold, rootMargin: '50px' }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold, reducedMotion])

  return { ref, inView }
}

export function useHover() {
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleEnter = () => setHovered(true)
    const handleLeave = () => setHovered(false)

    element.addEventListener('mouseenter', handleEnter)
    element.addEventListener('mouseleave', handleLeave)

    return () => {
      element.removeEventListener('mouseenter', handleEnter)
      element.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return { ref, hovered }
}

export function useClickOutside(callback: () => void) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        callback()
      }
    }

    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [callback])

  return ref
}

export function useKeyPress(targetKey: string, callback: () => void) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === targetKey) callback()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [targetKey, callback])
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    if (media.matches !== matches) setMatches(media.matches)

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches)
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [matches, query])

  return matches
}

export function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight })
    handleResize()
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}