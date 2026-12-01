'use client'

import { forwardRef, type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated' | 'interactive' | 'gradient-border'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  hover?: boolean
  asChild?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'default',
      padding = 'md',
      hover = false,
      asChild = false,
      className = '',
      style,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'rounded-2xl overflow-hidden'

    const variantStyles = {
      default: 'bg-nexora-card border border-nexora-border',
      glass: 'glass',
      elevated: 'bg-nexora-card border border-nexora-border shadow-card',
      interactive: 'bg-nexora-card border border-nexora-border hover:shadow-card-hover hover:border-nexora-electric-purple/30 cursor-pointer transition-all duration-normal ease-expo',
      'gradient-border': 'bg-nexora-card relative',
    }

    const paddingStyles = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
      xl: 'p-10',
    }

    const gradientBorderStyles = variant === 'gradient-border'
      ? {
          before: {
            content: '""',
            position: 'absolute',
            inset: '-1px',
            borderRadius: 'inherit',
            background: 'linear-gradient(135deg, rgba(188,19,254,0.5) 0%, rgba(0,243,255,0.3) 100%)',
            zIndex: -1,
            opacity: hover ? 1 : 0,
            transition: 'opacity var(--duration-normal) var(--ease-expo)',
          },
        }
      : null

    const Component = asChild ? motion.div : 'div'

    return (
      <Component
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], paddingStyles[padding], className)}
        style={style}
        whileHover={hover ? { y: -4, boxShadow: '0 8px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(188, 19, 254, 0.3), 0 0 30px rgba(188, 19, 254, 0.1)' } : undefined}
        {...props}
      >
        {variant === 'gradient-border' && (
          <motion.div
            className="absolute inset-0 -m-1 rounded-[inherit] bg-gradient-to-br from-nexora-electric-purple/50 to-nexora-accent-cyan/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: hover ? 1 : 0 }}
            transition={{ duration: 300 }}
            style={{ zIndex: -1, borderRadius: 'inherit' }}
          />
        )}
        <div className="relative z-10">{children}</div>
      </Component>
    )
  }
)

Card.displayName = 'Card'

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  )
)

CardHeader.displayName = 'CardHeader'

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ children, as: Component = 'h3', className = '', ...props }, ref) => (
    <Component
      ref={ref}
      className={cn('text-heading-md font-semibold text-nexora-white', className)}
      {...props}
    >
      {children}
    </Component>
  )
)

CardTitle.displayName = 'CardTitle'

interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ children, className = '', ...props }, ref) => (
    <p ref={ref} className={cn('text-body-sm text-nexora-muted mt-1', className)} {...props}>
      {children}
    </p>
  )
)

CardDescription.displayName = 'CardDescription'

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, className = '', ...props }, ref) => (
    <div ref={ref} className={cn(className)} {...props}>
      {children}
    </div>
  )
)

CardContent.displayName = 'CardContent'

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, className = '', ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center mt-4 pt-4 border-t border-nexora-border', className)}
      {...props}
    >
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

export function ProductCard({
  product,
  variant = 'default',
  onClick,
}: ProductCardProps) {
  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const isCompact = variant === 'compact'
  const isFeatured = variant === 'featured'

  return (
    <Card
      variant="interactive"
      padding={isCompact ? 'sm' : 'md'}
      onClick={onClick}
      className={cn(
        'flex flex-col h-full',
        isFeatured && 'lg:p-8',
        isCompact && 'flex-row max-w-full'
      )}
    >
      <div className={cn('relative overflow-hidden rounded-xl', isCompact ? 'w-32 h-32 flex-shrink-0' : 'aspect-video mb-4')}>
        <img
          src={product.thumbnailUrl}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-expo group-hover:scale-105"
          loading="lazy"
        />
        {(product.featured || product.trending || discount > 0) && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.featured && (
              <span className="px-2 py-0.5 text-caption font-semibold bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan text-nexora-white rounded-full">
                Featured
              </span>
            )}
            {product.trending && (
              <span className="px-2 py-0.5 text-caption font-semibold bg-nexora-accent-pink/90 text-nexora-white rounded-full">
                Trending
              </span>
            )}
            {discount > 0 && (
              <span className="px-2 py-0.5 text-caption font-semibold bg-nexora-accent-pink/90 text-nexora-white rounded-full">
                -{discount}%
              </span>
            )}
          </div>
        )}
      </div>

      <div className={cn('flex flex-col flex-1', isCompact ? 'justify-between p-4' : '')}>
        <div>
          <div className="flex items-center gap-2 text-caption text-nexora-muted mb-2">
            <span className="px-2 py-0.5 bg-nexora-dark rounded-full">{product.category.name}</span>
            <span className="flex items-center gap-1">
              <img
                src={product.creator.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${product.creator.username}`}
                alt={product.creator.displayName}
                className="w-4 h-4 rounded-full"
              />
              <span className={cn(
                'font-medium',
                product.creator.tier === 'pro' && 'text-nexora-electric-purple',
                product.creator.tier === 'enterprise' && 'text-nexora-accent-pink'
              )}>
                {product.creator.displayName}
              </span>
            </span>
          </div>

          <h3 className={cn(
            'font-semibold text-nexora-white line-clamp-2 transition-colors duration-fast group-hover:text-nexora-electric-purple',
            isCompact ? 'text-body-md' : 'text-heading-sm',
            isFeatured && 'text-heading-md'
          )}>
            {product.title}
          </h3>

          <p className={cn('text-nexora-muted mt-2 line-clamp-2', isCompact ? 'text-body-sm' : 'text-body-md')}>
            {product.shortDescription}
          </p>
        </div>

        <div className={cn('mt-4 flex items-center justify-between', isCompact ? 'mt-0 border-t border-nexora-border pt-4' : '')}>
          <div className="flex items-center gap-3">
            <span className={cn('font-bold', isCompact ? 'text-body-lg' : 'text-heading-sm')}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-body-sm text-nexora-muted line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-caption text-nexora-muted">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {product.rating.toFixed(1)}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {product.reviewCount}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {product.salesCount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </Card>
  )
}

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'