# NEXORA - Digital Marketplace

> **"Your Ideas. Your Digital Empire."**

A premium, futuristic digital marketplace for templates, designs, and tools built with Apple-level design aesthetics and Gen Z appeal.

![NEXORA Banner](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop)

## ✨ Features

- **🛍️ Digital Marketplace**: Discover, buy, and sell templates, designs, tools, UI kits, 3D assets, fonts, icons, and code.
- **🎨 Creator Portal**: Comprehensive dashboard for creators to manage products, track sales, view analytics, and manage payouts.
- **⭐ Ratings & Reviews**: Transparent rating system with verified purchase badges and helpful votes.
- **🔍 Smart Search & Categories**: Fast search with instant results, category filtering, price ranges, and tag filtering.
- **💎 Premium Membership**: Tiered membership system (Free, Pro, Enterprise) with exclusive perks, lower commissions, and advanced analytics.
- **📊 Creator Dashboards**: Real-time sales analytics, revenue charts, conversion tracking, and geographic data.
- **⚡ Super Crazy Animations**: 3D particle fields (Three.js/React Three Fiber), magnetic buttons, floating orbs, scroll-triggered reveals, kinetic typography, and smooth page transitions.

## 🎨 Branding & Style

- **Name**: NEXORA
- **Slogan**: "Your Ideas. Your Digital Empire."
- **Color Palette**: Electric Purple (`#BC13FE`), Accent Cyan (`#00F3FF`), Accent Pink (`#FF2D95`), Deep Dark (`#0A0A0F`), Off-White (`#FAFAFA`)
- **Style**: Clean, futuristic, glassmorphic, premium

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **UI & React**: React 19, TypeScript, Tailwind CSS v4
- **Animations**: Framer Motion, GSAP, React Three Fiber, Three.js, Custom GLSL Shaders
- **State Management**: Zustand (UI, Cart, Auth)
- **Data Fetching**: TanStack Query
- **Backend/Database**: Supabase (Auth, Postgres DB, Row Level Security, Realtime)
- **Payments**: Stripe (Checkout, Connect, Subscriptions, Payouts)
- **Form Handling**: React Hook Form + Zod

## 📁 Project Structure

```
my-website/
├── app/                          # Next.js App Router
│   ├── (marketing)/              # Marketing pages
│   │   └── page.tsx              # Homepage with 3D hero & animations
│   ├── globals.css               # Global styles, Tailwind v4 theme
│   ├── layout.tsx                # Root layout
│   └── providers.tsx            # Context providers (QueryClient, Theme)
├── components/
│   ├── animations/               # Animation components
│   │   ├── GlitchText.tsx        # Text glitch & reveal effects
│   │   ├── MagneticButton.tsx    # Magnetic button & card physics
│   │   ├── ParticleField.tsx     # Three.js 3D particles & floating orbs
│   │   └── ScrollReveal.tsx      # Framer Motion scroll animations
│   ├── layout/                   # Structural layout components
│   │   ├── Header.tsx            # Glassmorphic header with navigation
│   │   └── Footer.tsx            # Feature-rich footer
│   └── ui/                       # Reusable UI component system
│       ├── Button.tsx            # Button variants with ripple effects
│       ├── Card.tsx              # Glass & interactive card components
│       ├── Input.tsx             # Floating-label form inputs
│       └── Toaster.tsx           # Toast notifications
├── hooks/
│   └── useAnimation.ts           # Custom animation & interaction hooks
├── lib/
│   ├── constants.ts              # Brand tokens, categories, configuration
│   ├── stripe.ts                 # Stripe integration helper functions
│   ├── utils.ts                  # Helper utilities (formatting, math)
│   └── supabase/                 # Supabase configuration
│       ├── client.ts             # Browser Supabase client
│       ├── server.ts             # Server Supabase client
│       