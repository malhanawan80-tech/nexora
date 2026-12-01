'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Github, Twitter, Discord, Mail, Heart, Zap, Crown, Shield, Globe, Code } from 'lucide-react'

const footerLinks = {
  product: [
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'Categories', href: '/marketplace' },
    { label: 'Trending', href: '/marketplace?sort=trending' },
    { label: 'Premium', href: '/premium' },
    { label: 'Pricing', href: '/premium#pricing' },
  ],
  creators: [
    { label: 'Become a Creator', href: '/creators' },
    { label: 'Creator Dashboard', href: '/creators/dashboard' },
    { label: 'Upload Product', href: '/creators/upload' },
    { label: 'Analytics', href: '/creators/dashboard/analytics' },
    { label: 'Creator Guide', href: '/creators/guide' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Press', href: '/press' },
    { label: 'Contact', href: '/contact' },
  ],
  support: [
    { label: 'Help Center', href: '/support' },
    { label: 'Documentation', href: '/docs' },
    { label: 'API Reference', href: '/docs/api' },
    { label: 'Community', href: '/community' },
    { label: 'Status', href: '/status' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Licenses', href: '/licenses' },
    { label: 'Security', href: '/security' },
  ],
}

const socialLinks = [
  { platform: 'Twitter', href: 'https://twitter.com/nexora', icon: Twitter },
  { platform: 'GitHub', href: 'https://github.com/nexora', icon: Github },
  { platform: 'Discord', href: 'https://discord.gg/nexora', icon: Discord },
  { platform: 'Email', href: 'mailto:hello@nexora.dev', icon: Mail },
]

const features = [
  { icon: Zap, label: 'Instant Delivery', description: 'Get your digital products immediately after purchase' },
  { icon: Shield, label: 'Secure Payments', description: 'Protected by Stripe with buyer protection' },
  { icon: Globe, label: 'Global Access', description: 'Available worldwide with local pricing' },
  { icon: Crown, label: 'Premium Quality', description: 'Curated selection from top creators' },
  { icon: Code, label: 'Developer Friendly', description: 'API access and integrations for builders' },
  { icon: Heart, label: 'Creator First', description: 'Fair revenue share and transparent analytics' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-nexora-black border-t border-nexora-border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-nexora-electric-purple/5 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-nexora-electric-purple/10 via-transparent to-transparent" />

      <div className="relative container-nexora py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="NEXORA Home">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nexora-electric-purple to-nexora-accent-cyan flex items-center justify-center">
                <span className="text-heading-lg font-bold text-nexora-white">N</span>
              </div>
              <span className="font-display font-bold text-heading-lg gradient-text">NEXORA</span>
            </Link>
            <p className="text-body-md text-nexora-muted mb-6 max-w-xs">
              Your Ideas. Your Digital Empire. The premium marketplace for discovering, buying, and selling digital products.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-nexora-dark border border-nexora-border flex items-center justify-center text-nexora-muted hover:text-nexora-electric-purple hover:border-nexora-electric-purple/50 transition-all duration-fast"
                    aria-label={social.platform}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          <nav aria-label="Product links">
            <h3 className="font-semibold text-nexora-white mb-4">Product</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-nexora-muted hover:text-nexora-electric-purple transition-colors duration-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Creators links">
            <h3 className="font-semibold text-nexora-white mb-4">Creators</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.creators.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-nexora-muted hover:text-nexora-electric-purple transition-colors duration-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company links">
            <h3 className="font-semibold text-nexora-white mb-4">Company</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-nexora-muted hover:text-nexora-electric-purple transition-colors duration-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support links">
            <h3 className="font-semibold text-nexora-white mb-4">Support</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-nexora-muted hover:text-nexora-electric-purple transition-colors duration-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal links">
            <h3 className="font-semibold text-nexora-white mb-4">Legal</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-md text-nexora-muted hover:text-nexora-electric-purple transition-colors duration-fast"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.label}
                className="glass rounded-2xl p-6 hover:border-nexora-electric-purple/30 transition-all duration-normal"
              >
                <div className="w-12 h-12 rounded-xl bg-nexora-electric-purple/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-nexora-electric-purple" />
                </div>
                <h4 className="font-semibold text-nexora-white mb-2">{feature.label}</h4>
                <p className="text-body-sm text-nexora-muted">{feature.description}</p>
              </div>
            )
          })}
        </div>

        <div className="pt-8 border-t border-nexora-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-nexora-muted">
              © {currentYear} NEXORA. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-body-sm text-nexora-muted">
              <span>Built with Next.js, React, Three.js & Framer Motion</span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-nexora-accent-pink" aria-hidden="true" />
                Made for creators
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}