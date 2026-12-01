'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ParticleField } from '@/components/animations/ParticleField'
import { MagneticButton } from '@/components/animations/MagneticButton'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal'
import { GradientText, RevealChars, RevealText, TypewriterText } from '@/components/animations/GlitchText'
import { useCounter, useScrollProgress, useWindowSize } from '@/hooks/useAnimation'
import { BRAND } from '@/lib/constants'

const featuredProducts = [
  {
    id: '1',
    slug: 'modern-dashboard-ui-kit',
    title: 'Modern Dashboard UI Kit',
    shortDescription: 'Clean, minimalist dashboard design with React components',
    price: 49,
    originalPrice: 79,
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    category: { name: 'UI Kits', slug: 'ui-kits' },
    creator: { username: 'designstudio', displayName: 'Design Studio', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=designstudio', tier: 'pro' },
    rating: 4.9,
    reviewCount: 128,
    salesCount: 456,
    featured: true,
    trending: true,
  },
  {
    id: '2',
    slug: 'figma-template-pack',
    title: 'Figma Template Pack',
    shortDescription: 'Complete Figma design system with 50+ components',
    price: 29,
    thumbnailUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
    category: { name: 'Templates', slug: 'templates' },
    creator: { username: 'figmadesign', displayName: 'Figma Design', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=figmadesign', tier: 'pro' },
    rating: 4.8,
    reviewCount: 92,
    salesCount: 324,
    featured: true,
  },
  {
    id: '3',
    slug: 'react-admin-panel',
    title: 'React Admin Panel',
    shortDescription: 'Admin dashboard template with data tables and charts',
    price: 39,
    thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop',
    category: { name: 'Code', slug: 'code' },
    creator: { username: 'reactdev', displayName: 'React Dev', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=reactdev', tier: 'pro' },
    rating: 4.7,
    reviewCount: 78,
    salesCount: 289,
    featured: true,
  },
]

const categories = [
  { id: 'templates', name: 'Templates', icon: '📄', count: 1245 },
  { id: 'designs', name: 'Designs', icon: '🎨', count: 892 },
  { id: 'tools', name: 'Tools', icon: '🔧', count: 678 },
  { id: 'ui-kits', name: 'UI Kits', icon: '📱', count: 432 },
  { id: 'icons', name: 'Icons', icon: '🎯', count: 321 },
  { id: 'fonts', name: 'Fonts', icon: '🔤', count: 210 },
  { id: '3d-assets', name: '3D Assets', icon: '🟣', count: 156 },
  { id: 'code', name: 'Code', icon: '</>', count: 987 },
]

const creatorTestimonials = [
  {
    id: '1',
    name: 'Sarah K.',
    username: '@sarahdesign',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    role: 'UI/UX Designer',
    quote: 'NEXORA gave me a platform to showcase my work and earn passive income. The community is amazing!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Mike T.',
    username: '@mikethedev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
    role: 'Frontend Developer',
    quote: 'The React templates sell themselves. Easy upload, great analytics, and fair payouts.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emma L.',
    username: '@emma3d',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
    role: '3D Artist',
    quote: 'My 3D assets get discovered by buyers worldwide. NEXORA handles everything.',
    rating: 5,
  },
]

const stats = [
  { label: 'Products Sold', value: '50K+', description: 'Digital products sold worldwide' },
  { label: 'Creators', value: '2.5K+', description: 'Talented creators on the platform' },
  { label: 'Revenue Generated', value: '$12M+', description: 'Total creator earnings' },
  { label: 'Countries', value: '120+', description: 'Serving creators globally' },
]

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  const scrollProgress = useScrollProgress()
  const { width } = useWindowSize()
  const { ref: counterRef, count: productsSold } = useCounter(50000, 3000, true)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isMobile = width < 768

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background 3D Elements */}
      {mounted && (
        <>
          <ParticleField
            count={3000}
            color="#BC13FE"
            size={2}
            speed={0.3}
            interactive
            className="absolute inset-0 -z-10"
          />
          <div className="absolute inset-0 -z-10 opacity-30">
            <ParticleField
              count={1000}
              color="#00F3FF"
              size={1.5}
              speed={0.5}
              interactive={false}
            />
          </div>
          {!isMobile && (
            <FloatingOrbs count={8} className="absolute inset-0 -z-5" />
          )}
        </>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-nexora-electric-purple/20 to-nexora-accent-cyan/20 blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-nexora-accent-pink/20 to-nexora-electric-purple/20 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container-nexora text-center">
          <StaggerContainer staggerDelay={0.08} delay={0.3}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border border-nexora-border/50 mb-6">
                <span className="text-nexora-accent-cyan text-body-sm font-medium">✨ NEW</span>
                <span className="text-nexora-white text-body-sm">Premium Membership Launched!</span>
                <Button variant="ghost" size="sm" className="text-nexora-accent-cyan">
                  Learn More
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
              className="mb-8"
            >
              <h1 className="text-heading-xl md:text-display-md lg:text-display-lg font-bold text-nexora-white mb-4">
                <GradientText gradient="text" animated>
                  Your Ideas. Your Digital Empire.
                </GradientText>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.87, 0, 0.13, 1] }}
              className="max-w-2xl mx-auto text-body-lg text-nexora-muted mb-12"
            >
              <RevealText delay={0.6}>
                Discover, buy, and sell premium digital products. Join {productsSold.toLocaleString()} creators and buyers in the ultimate digital marketplace.
              </RevealText>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.87, 0, 0.13, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <MagneticButton
                variant="primary"
                size="lg"
                onClick={() => window.location.href = '/marketplace'}
                className="px-8 py-4 text-lg"
              >
                Explore Marketplace
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                size="lg"
                onClick={() => window.location.href = '/creators'}
                className="px-8 py-4 text-lg"
              >
                Become a Creator
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex items-center justify-center gap-4 mb-16"
            >
              <span className="text-nexora-muted text-body-sm">Trusted by</span>
              <div className="flex items-center gap-2">
                {['Figma', 'React', 'Webflow', 'Framer'].map((tech) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.9 + ['Figma', 'React', 'Webflow', 'Framer'].indexOf(tech) * 0.1 }}
                    className="w-10 h-10 rounded-xl bg-nexora-dark border border-nexora-border flex items-center justify-center text-nexora-muted"
                  >
                    {tech === 'Figma' && '🎨'}
                    {tech === 'React' && '⚛️'}
                    {tech === 'Webflow' && '🌊'}
                    {tech === 'Framer' && '🟣'}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 120 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: [0.87, 0, 0.13, 1] }}
              className="flex items-center justify-center gap-8"
            >
              <div className="flex items-center gap-2 text-body-sm text-nexora-muted">
                <span className="w-2 h-2 rounded-full bg-nexora-accent-cyan animate-pulse" />
                <span>Scroll to explore</span>
              </div>
            </motion.div>
          </StaggerContainer>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container-nexora">
          <StaggerContainer staggerDelay={0.1}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
              className="text-center mb-16"
            >
              <h2 className="text-heading-lg font-semibold text-nexora-white mb-4">
                <RevealText>
                  Empowering creators worldwide
                </RevealText>
              </h2>
              <p className="max-w-2xl mx-auto text-body-md text-nexora-muted">
                <RevealText delay={0.2}>
                  Join thousands of creators who trust NEXORA to showcase their work and earn from their passion.
                </RevealText>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-3xl font-bold text-nexora-white mb-2">{stat.value}</div>
                  <div className="text-body-sm text-nexora-muted">{stat.label}</div>
                  <div className="text-caption text-nexora-border mt-2">{stat.description}</div>
                </motion.div>
              ))}
            </motion.div>
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="container-nexora">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-heading-lg font-semibold text-nexora-white mb-4">
              <RevealText>
                Featured Products
              </RevealText>
            </h2>
            <p className="max-w-2xl mx-auto text-body-md text-nexora-muted">
              <RevealText delay={0.2}>
                Handpicked premium digital products from top creators
              </RevealText>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {featuredProducts.map((product, index) => (
              <StaggerItem key={product.id} delay={index * 0.1}>
                <ProductCard product={product} variant="featured" />
              </StaggerItem>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.87, 0, 0.13, 1] }}
            className="text-center"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.location.href = '/marketplace'}
            >
              Browse All Products
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container-nexora">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-heading-lg font-semibold text-nexora-white mb-4">
              <RevealText>
                Explore Categories
              </RevealText>
            </h2>
            <p className="max-w-2xl mx-auto text-body-md text-nexora-muted">
              <RevealText delay={0.2}>
                Find the perfect digital product for your next project
              </RevealText>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {categories.map((category) => (
              <motion.div
                key={category.id}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Card
                  variant="interactive"
                  padding="md"
                  className="h-full hover:border-nexora-electric-purple/30 transition-all duration-normal"
                  onClick={() => window.location.href = `/marketplace?category=${category.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-nexora-electric-purple to-nexora-accent-cyan flex items-center justify-center text-nexora-white text-2xl">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-nexora-white">{category.name}</h3>
                      <p className="text-body-sm text-nexora-muted">{category.count.toLocaleString()} products</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Creator Testimonials */}
      <section className="py-20">
        <div className="container-nexora">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-heading-lg font-semibold text-nexora-white mb-4">
              <RevealText>
                What Creators Say
              </RevealText>
            </h2>
            <p className="max-w-2xl mx-auto text-body-md text-nexora-muted">
              <RevealText delay={0.2}>
                Join creators who've turned their passion into profit
              </RevealText>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {creatorTestimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Card variant="glass" padding="md" className="h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold text-nexora-white">{testimonial.name}</h4>
                      <p className="text-body-sm text-nexora-muted">{testimonial.username}</p>
                    </div>
                  </div>
                  <p className="text-body-md text-nexora-white mb-4">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-nexora-accent-cyan"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-nexora-electric-purple/10 via-transparent to-nexora-accent-cyan/10" />
        <div className="container-nexora text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
            className="mb-8"
          >
            <h2 className="text-heading-lg font-semibold text-nexora-white mb-4">
              <RevealText>
                Ready to Elevate Your Digital Game?
              </RevealText>
            </h2>
            <p className="max-w-2xl mx-auto text-body-md text-nexora-muted mb-12">
              <RevealText delay={0.2}>
                Join NEXORA today and unlock access to thousands of premium digital products.
              </RevealText>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <MagneticButton
              variant="primary"
              size="lg"
              onClick={() => window.location.href = '/marketplace'}
              className="px-8 py-4 text-lg"
            >
              Start Browsing
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              size="lg"
              onClick={() => window.location.href = '/creators'}
              className="px-8 py-4 text-lg"
            >
              Start Selling
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan z-50"
        style={{ transform: `scaleX(${scrollProgress})` }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrollProgress }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />
    </div>
  )
}

function ProductCard({ product, variant = 'default' }: { product: any; variant?: 'default' | 'featured' }) {
  return (
    <Card
      variant="interactive"
      padding={variant === 'featured' ? 'lg' : 'md'}
      className={variant === 'featured' ? 'h-full' : 'h-full'}
    >
      <div className="relative overflow-hidden rounded-xl mb-4">
        <img
          src={product.thumbnailUrl}
          alt={product.title}
          className="w-full h-48 object-cover transition-transform duration-500 ease-expo group-hover:scale-105"
          loading="lazy"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 px-2 py-0.5 text-caption font-semibold bg-gradient-to-r from-nexora-electric-purple to-nexora-accent-cyan text-nexora-white rounded-full">
            Featured
          </span>
        )}
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-2 text-caption text-nexora-muted mb-2">
          <span className="px-2 py-0.5 bg-nexora-dark rounded-full">{product.category.name}</span>
          <span className="flex items-center gap-1">
            <img
              src={product.creator.avatarUrl}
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

        <h3 className={cn('font-semibold text-nexora-white mb-2', variant === 'featured' ? 'text-heading-md' : 'text-body-md')}>
          {product.title}
        </h3>

        <p className={cn('text-nexora-muted mb-4', variant === 'featured' ? 'text-body-md' : 'text-body-sm')}>
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={cn('font-bold', variant === 'featured' ? 'text-heading-sm' : 'text-body-lg')}>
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