'use client'

import { forwardRef, type HTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated' | 'interactive' | 'gradient-border'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  hover?: boolean
  asChild?: boolean
}

const variantStyles: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-nexora-card border border-nexora-border',
  glass: 'glass',
  elevated: 'bg-nexora-card border border-nexora-border shadow-card',
  interactive:
    'bg-nexora-card border border-nexora-border hover:shadow-card-hover hover:border-nexora-electric-purple/30 cursor-pointer transition-all duration-normal ease-expo',
  'gradient-border': 'bg-nexora-card relative',
}

const paddingStyles: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'default',
      padding = 'md',
      hover = false,
      asChild: _asChild = false,
      className = '',
      style,
      ...props
    },
    ref
  ) => (
    <motion.div
      ref={ref}
      className={cn('rounded-2xl overflow-hidden', variantStyles[variant], paddingStyles[padding], className)}
      style={style}
      whileHover={hover ? { y: -4 } : undefined}
      {...props}
    >
      {variant === 'gradient-border' && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -m-1 rounded-[inherit] bg-gradient-to-br from-nexora-electric-purple/50 to-nexora-accent-cyan/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ zIndex: -1, borderRadius: 'inherit' }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
)
Card.displayName = 'Card'

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={cn('mb-4', className)} {...props}>{children}</div>
  )
)
CardHeader.displayName = 'CardHeader'

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}
export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ children, as: Component = 'h3', className = '', ...props }, ref) => (
    <Component ref={ref} className={cn('text-heading-md font-semibold text-nexora-white', className)} {...props}>
      {children}
    </Component>
  )
)
CardTitle.displayName = 'CardTitle'

interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ children, className = '', ...props }, ref) => (
    <p ref={ref} className={cn('text-body-sm text-nexora-muted mt-1', className)} {...props}>{children}</p>
  )
)
CardDescription.displayName = 'CardDescription'

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}
export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={cn(className)} {...props}>{children}</div>
  )
)
CardContent.displayName = 'CardContent'

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}
export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center mt-4 pt-4 border-t border-nexora-border', className)} {...props}>
      {children}
    </div>
  )
)
CardFooter.displayName = 'CardFooter'

interface ProductCardProps {
  product: {
    id: string
    slug: string
    title: string
    shortDescription: string
    price: number
    originalPrice?: number
    thumbnailUrl: string
    category: { name: string; slug: string }
    creator: { username: string; displayName: string; avatarUrl?: string; tier: string }
    rating: number
    reviewCount: number
    salesCount: number
    featured: boolean
    trending: boolean
  }
  variant?: 'default' | 'compact' | 'featured'
  onClick?: () => void
}

export function ProductCard({ product, variant = 'default', onClick }: ProductCardProps) {
  const compact = variant === 'compact'
  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Card variant="interactive" padding={compact ? 'sm' : 'md'} onClick={onClick} className={cn('flex flex-col h-full', compact && 'flex-row')}>
      <div className={cn('relative overflow-hidden rounded-xl', compact ? 'w-32 h-32 shrink-0' : 'aspect-video mb-4')}>
        <img src={product.thumbnailUrl} alt={product.title} className="w-full h-full object-cover" loading="lazy" />
        {(product.featured || product.trending || discount > 0) && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.featured && <span className="rounded-full bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan px-2 py-0.5 text-caption font-semibold text-nexora-white">Featured</span>}
            {product.trending && <span className="rounded-full bg-nexora-accent-pink/90 px-2 py-0.5 text-caption font-semibold text-nexora-white">Trending</span>}
            {discount > 0 && <span className="rounded-full bg-nexora-accent-pink/90 px-2 py-0.5 text-caption font-semibold text-nexora-white">-{discount}%</span>}
          </div>
        )}
      </div>
      <div className={cn('flex flex-1 flex-col', compact && 'justify-between p-4')}>
        <div>
          <div className="mb-2 flex items-center gap-2 text-caption text-nexora-muted">
            <span className="rounded-full bg-nexora-dark px-2 py-0.5">{product.category.name}</span>
            <span className="flex items-center gap-1">
              <img src={product.creator.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${product.creator.username}`} alt="" className="h-4 w-4 rounded-full" />
              <span>{product.creator.displayName}</span>
            </span>
          </div>
          <h3 className="line-clamp-2 font-semibold text-nexora-white">{product.title}</h3>
          <p className="mt-2 line-clamp-2 text-body-sm text-nexora-muted">{product.shortDescription}</p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-bold">${product.price.toFixed(2)}</span>
          <span className="text-caption text-nexora-muted" aria-label={`Rating ${product.rating.toFixed(1)}`}>
            ★ {product.rating.toFixed(1)} · {product.reviewCount} reviews · {product.salesCount.toLocaleString()} sales
          </span>
        </div>
      </div>
    </Card>
  )
}
