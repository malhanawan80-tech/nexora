'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useUIStore, useTheme } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { Menu, X, Search, Sun, Moon, Monitor, User, LogOut, LayoutDashboard, Store, Crown, Bell, ChevronDown, ShoppingBag } from 'lucide-react'

const navItems = [
  { href: '/marketplace', label: 'Marketplace', icon: Store },
  { href: '/creators', label: 'Creators', icon: LayoutDashboard },
  { href: '/premium', label: 'Premium', icon: Crown },
]

export function Header() {
  const pathname = usePathname()
  const { theme, setTheme, toggleTheme } = useTheme()
  const { user, logout } = useAuthStore()
  const { mobileMenuOpen, setMobileMenuOpen, searchOpen, setSearchOpen, searchQuery, setSearchQuery, userMenuOpen, setUserMenuOpen, notificationsOpen, setNotificationsOpen } = useUIStore()
  const [scrolled, setScrolled] = useState(false)
  const [themeMounted, setThemeMounted] = useState(false)

  useEffect(() => {
    setThemeMounted(true)
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleThemeToggle = () => {
    if (theme === 'system') {
      setTheme('light')
    } else {
      toggleTheme()
    }
  }

  const getThemeIcon = () => {
    if (!themeMounted) return <Monitor className="w-5 h-5" />
    if (theme === 'dark') return <Moon className="w-5 h-5" />
    if (theme === 'light') return <Sun className="w-5 h-5" />
    return <Monitor className="w-5 h-5" />
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-normal ease-expo',
        scrolled ? 'glass-strong shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : 'bg-transparent'
      )}
      style={{ backdropFilter: scrolled ? 'blur(40px)' : 'none' }}
    >
      <nav className="container-nexora" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 z-10" aria-label="NEXORA Home">
            <motion.div
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-nexora-electric-purple to-nexora-accent-cyan flex items-center justify-center"
              animate={{ rotate: [0, 0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              initial={false}
            >
              <span className="text-heading-sm font-bold text-nexora-white">N</span>
            </motion.div>
            <span className="hidden lg:block font-display font-bold text-heading-sm gradient-text">
              NEXORA
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 text-body-md font-medium transition-colors duration-fast',
                    'hover:text-nexora-electric-purple',
                    isActive ? 'text-nexora-electric-purple' : 'text-nexora-muted'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-nexora-muted" aria-hidden="true" />
              <Input
                type="search"
                placeholder="Search products, creators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                className="w-64 bg-nexora-dark/50 border-nexora-border/50 focus:border-nexora-electric-purple/50"
              />
              <AnimatePresence>
                {searchOpen && searchQuery && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-xl overflow-hidden shadow-lg"
                  >
                    <div className="p-3 text-body-sm text-nexora-muted">Search results for "{searchQuery}"</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button variant="ghost" size="icon" onClick={handleThemeToggle} aria-label="Toggle theme">
              {getThemeIcon()}
            </Button>

            {user ? (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  aria-label="User menu"
                  aria-expanded={userMenuOpen}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nexora-electric-purple to-nexora-accent-cyan flex items-center justify-center overflow-hidden">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-body-sm font-bold text-nexora-white">
                        {user.displayName.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                </Button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-56 glass-strong rounded-xl overflow-hidden shadow-lg border border-nexora-border"
                    >
                      <div className="p-3 border-b border-nexora-border">
                        <p className="font-semibold text-nexora-white">{user.displayName}</p>
                        <p className="text-body-sm text-nexora-muted">@{user.username}</p>
                        <span className={cn(
                          'inline-block mt-1 px-2 py-0.5 text-caption font-medium rounded-full',
                          user.tier === 'pro' && 'bg-nexora-electric-purple/20 text-nexora-electric-purple',
                          user.tier === 'enterprise' && 'bg-nexora-accent-pink/20 text-nexora-accent-pink',
                          user.tier === 'free' && 'bg-nexora-muted/20 text-nexora-muted'
                        )}>
                          {user.tier.charAt(0).toUpperCase() + user.tier.slice(1)}
                        </span>
                      </div>
                      <nav className="py-2">
                        <Link
                          href="/creators/dashboard"
                          className={cn(
                            'flex items-center gap-3 px-3 py-2 text-body-md transition-colors',
                            'hover:bg-nexora-electric-purple/10 hover:text-nexora-electric-purple'
                          )}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <LayoutDashboard className="w-5 h-5" />
                          Dashboard
                        </Link>
                        <Link
                          href="/creators/upload"
                          className={cn(
                            'flex items-center gap-3 px-3 py-2 text-body-md transition-colors',
                            'hover:bg-nexora-electric-purple/10 hover:text-nexora-electric-purple'
                          )}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                          </svg>
                          Upload Product
                        </Link>
                        <Link
                          href="/purchases"
                          className={cn(
                            'flex items-center gap-3 px-3 py-2 text-body-md transition-colors',
                            'hover:bg-nexora-electric-purple/10 hover:text-nexora-electric-purple'
                          )}
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <ShoppingBag className="w-5 h-5" />
                          Purchases
                        </Link>
                        <hr className="my-2 border-nexora-border" />
                        <button
                          onClick={() => { logout(); setUserMenuOpen(false); }}
                          className={cn(
                            'flex items-center gap-3 w-full px-3 py-2 text-body-md text-nexora-accent-pink transition-colors',
                            'hover:bg-nexora-accent-pink/10'
                          )}
                        >
                          <LogOut className="w-5 h-5" />
                          Sign Out
                        </button>
                      </nav>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => window.location.href = '/login'}>
                  Sign In
                </Button>
                <Button size="sm" onClick={() => window.location.href = '/signup'}>
                  Get Started
                </Button>
              </div>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 bg-nexora-black/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="lg:hidden fixed top-0 right-0 bottom-0 w-80 z-50 glass-strong border-l border-nexora-border flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-nexora-border">
              <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-nexora-electric-purple to-nexora-accent-cyan flex items-center justify-center">
                  <span className="text-heading-sm font-bold text-nexora-white">N</span>
                </div>
                <span className="font-display font-bold text-heading-sm gradient-text">NEXORA</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X className="w-6 h-6" />
              </Button>
            </div>
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-3 py-3 rounded-xl text-body-md font-medium transition-all',
                      isActive
                        ? 'bg-nexora-electric-purple/10 text-nexora-electric-purple'
                        : 'text-nexora-muted hover:text-nexora-white hover:bg-nexora-dark'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                )
              })}
              <hr className="border-nexora-border my-4" />
              {user ? (
                <div className="space-y-2">
                  <Link
                    href="/creators/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-body-md font-medium text-nexora-white hover:bg-nexora-dark transition-colors"
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                  </Link>
                  <Link
                    href="/creators/upload"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-body-md font-medium text-nexora-white hover:bg-nexora-dark transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    Upload Product
                  </Link>
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-body-md font-medium text-nexora-accent-pink hover:bg-nexora-accent-pink/10 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Button variant="outline" className="w-full" onClick={() => { window.location.href = '/login'; setMobileMenuOpen(false); }}>
                    Sign In
                  </Button>
                  <Button className="w-full" onClick={() => { window.location.href = '/signup'; setMobileMenuOpen(false); }}>
                    Get Started
                  </Button>
                </div>
              )}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>
    </motion.header>
  )
}