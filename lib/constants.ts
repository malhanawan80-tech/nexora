export const BRAND = {
  name: 'NEXORA',
  slogan: 'Your Ideas. Your Digital Empire.',
  description: 'A premium digital marketplace for templates, designs, and tools. Discover, buy, and sell digital products.',
  colors: {
    black: '#0A0A0F',
    white: '#FAFAFA',
    electricPurple: '#BC13FE',
    purpleGlow: '#BC13FE',
    purpleDim: '#8B00CC',
    dark: '#12121A',
    card: '#1A1A24',
    border: '#2A2A3A',
    muted: '#6B6B7B',
    accentCyan: '#00F3FF',
    accentPink: '#FF2D95',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #BC13FE 0%, #00F3FF 100%)',
    radial: 'radial-gradient(ellipse at center, #BC13FE 0%, #0A0A0F 70%)',
    text: 'linear-gradient(135deg, #FAFAFA 0%, #BC13FE 50%, #00F3FF 100%)',
    card: 'linear-gradient(145deg, rgba(26,26,36,0.9) 0%, rgba(18,18,26,0.8) 100%)',
    border: 'linear-gradient(135deg, rgba(188,19,254,0.5) 0%, rgba(0,243,255,0.3) 100%)',
  },
} as const

export const CATEGORIES = [
  { id: 'templates', name: 'Templates', icon: 'layout-template', count: 0 },
  { id: 'designs', name: 'Designs', icon: 'palette', count: 0 },
  { id: 'tools', name: 'Tools', icon: 'wrench', count: 0 },
  { id: 'ui-kits', name: 'UI Kits', icon: 'layers', count: 0 },
  { id: 'icons', name: 'Icons', icon: 'square-pen', count: 0 },
  { id: 'fonts', name: 'Fonts', icon: 'type', count: 0 },
  { id: '3d-assets', name: '3D Assets', icon: 'box', count: 0 },
  { id: 'code', name: 'Code', icon: 'code', count: 0 },
] as const

export const PRODUCT_TYPES = [
  { id: 'figma', name: 'Figma', extension: '.fig' },
  { id: 'sketch', name: 'Sketch', extension: '.sketch' },
  { id: 'xd', name: 'Adobe XD', extension: '.xd' },
  { id: 'psd', name: 'Photoshop', extension: '.psd' },
  { id: 'ai', name: 'Illustrator', extension: '.ai' },
  { id: 'html', name: 'HTML/CSS', extension: '.zip' },
  { id: 'react', name: 'React', extension: '.zip' },
  { id: 'vue', name: 'Vue', extension: '.zip' },
  { id: 'notion', name: 'Notion', extension: '.json' },
  { id: 'framer', name: 'Framer', extension: '.framer' },
  { id: 'webflow', name: 'Webflow', extension: '.zip' },
  { id: 'other', name: 'Other', extension: '' },
] as const

export const PRICE_RANGES = [
  { id: 'free', name: 'Free', min: 0, max: 0 },
  { id: 'under-10', name: 'Under $10', min: 0.01, max: 10 },
  { id: '10-25', name: '$10 - $25', min: 10, max: 25 },
  { id: '25-50', name: '$25 - $50', min: 25, max: 50 },
  { id: '50-100', name: '$50 - $100', min: 50, max: 100 },
  { id: 'over-100', name: 'Over $100', min: 100, max: Infinity },
] as const

export const SORT_OPTIONS = [
  { id: 'newest', name: 'Newest', field: 'createdAt', order: 'desc' },
  { id: 'popular', name: 'Most Popular', field: 'salesCount', order: 'desc' },
  { id: 'rating', name: 'Highest Rated', field: 'rating', order: 'desc' },
  { id: 'price-low', name: 'Price: Low to High', field: 'price', order: 'asc' },
  { id: 'price-high', name: 'Price: High to Low', field: 'price', order: 'desc' },
  { id: 'trending', name: 'Trending', field: 'trendingScore', order: 'desc' },
] as const

export const PREMIUM_TIERS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    features: [
      'Browse all products',
      'Purchase individual items',
      'Basic search & filters',
      'Creator profile',
      '5 product uploads/month',
      'Standard support',
    ],
    limitations: ['No analytics', 'No premium badge', 'Standard commission'],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19,
    period: 'month',
    features: [
      'Everything in Free',
      'Unlimited uploads',
      'Advanced analytics dashboard',
      'Priority search placement',
      'Custom creator storefront',
      'Lower commission (10%)',
      'Email marketing tools',
      'API access',
      'Premium badge',
    ],
    limitations: [],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 79,
    period: 'month',
    features: [
      'Everything in Pro',
      'Team collaboration (up to 10)',
      'White-label storefront',
      'Custom commission rates',
      'Dedicated support',
      'Custom integrations',
      'Advanced security',
      'SLA guarantee',
      'Custom contracts',
    ],
    limitations: [],
    popular: false,
  },
] as const

export const RATING_LABELS = [
  { value: 1, label: 'Poor' },
  { value: 2, label: 'Fair' },
  { value: 3, label: 'Good' },
  { value: 4, label: 'Very Good' },
  { value: 5, label: 'Excellent' },
] as const

export const ORDER_STATUSES = [
  { id: 'pending', name: 'Pending', color: 'yellow' },
  { id: 'processing', name: 'Processing', color: 'blue' },
  { id: 'completed', name: 'Completed', color: 'green' },
  { id: 'failed', name: 'Failed', color: 'red' },
  { id: 'refunded', name: 'Refunded', color: 'gray' },
  { id: 'disputed', name: 'Disputed', color: 'orange' },
] as const

export const PAYOUT_STATUSES = [
  { id: 'pending', name: 'Pending', color: 'yellow' },
  { id: 'processing', name: 'Processing', color: 'blue' },
  { id: 'paid', name: 'Paid', color: 'green' },
  { id: 'failed', name: 'Failed', color: 'red' },
  { id: 'cancelled', name: 'Cancelled', color: 'gray' },
] as const

export const NOTIFICATION_TYPES = [
  { id: 'sale', name: 'New Sale', icon: 'shopping-bag', color: 'green' },
  { id: 'review', name: 'New Review', icon: 'star', color: 'yellow' },
  { id: 'follow', name: 'New Follower', icon: 'user-plus', color: 'blue' },
  { id: 'payout', name: 'Payout Received', icon: 'dollar-sign', color: 'purple' },
  { id: 'system', name: 'System Update', icon: 'info', color: 'gray' },
  { id: 'promotion', name: 'Promotion', icon: 'megaphone', color: 'pink' },
] as const

export const ANIMATION_PRESETS = {
  pageEnter: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] },
  },
  pageExit: {
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3, ease: [0.87, 0, 0.13, 1] },
  },
  staggerContainer: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  },
  staggerItem: {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] } },
  },
  scaleTap: {
    whileTap: { scale: 0.95 },
  },
  scaleHover: {
    whileHover: { scale: 1.02 },
  },
  liftHover: {
    whileHover: { y: -4, boxShadow: '0 8px 40px rgba(0,0,0,0.4), 0 0 30px rgba(188,19,254,0.1)' },
  },
  magnetic: {
    whileHover: { scale: 1.02 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.3 },
  },
  slideUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] },
  },
  slideDown: {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] },
  },
  slideLeft: {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] },
  },
  slideRight: {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] },
  },
  blurIn: {
    initial: { opacity: 0, filter: 'blur(10px)' },
    animate: { opacity: 1, filter: 'blur(0px)' },
    transition: { duration: 0.5, ease: [0.87, 0, 0.13, 1] },
  },
  rotateIn: {
    initial: { opacity: 0, rotate: -5, scale: 0.95 },
    animate: { opacity: 1, rotate: 0, scale: 1 },
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
  },
} as const

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  '3xl': 1920,
} as const

export const Z_INDEX = {
  dropdown: 100,
  sticky: 200,
  fixed: 300,
  modalBackdrop: 400,
  modal: 500,
  popover: 600,
  tooltip: 700,
  toast: 800,
} as const

export const STORAGE_KEYS = {
  theme: 'nexora-theme',
  cart: 'nexora-cart',
  recentlyViewed: 'nexora-recently-viewed',
  searchHistory: 'nexora-search-history',
  preferences: 'nexora-preferences',
  authToken: 'nexora-auth-token',
} as const

export const QUERY_KEYS = {
  products: ['products'],
  product: (id: string) => ['products', id],
  categories: ['categories'],
  featuredProducts: ['products', 'featured'],
  trendingProducts: ['products', 'trending'],
  userProducts: (userId: string) => ['products', 'user', userId],
  orders: ['orders'],
  order: (id: string) => ['orders', id],
  sales: ['sales'],
  analytics: ['analytics'],
  payouts: ['payouts'],
  profile: ['profile'],
  notifications: ['notifications'],
  reviews: (productId: string) => ['reviews', productId],
} as const

export const API_ROUTES = {
  products: '/api/products',
  creators: '/api/creators',
  purchases: '/api/purchases',
  webhooks: '/api/webhooks',
  auth: '/api/auth',
  upload: '/api/upload',
  search: '/api/search',
} as const

export const EXTERNAL_LINKS = {
  github: 'https://github.com/nexora',
  twitter: 'https://twitter.com/nexora',
  discord: 'https://discord.gg/nexora',
  docs: 'https://docs.nexora.dev',
  support: 'https://support.nexora.dev',
  careers: 'https://careers.nexora.dev',
  privacy: 'https://nexora.dev/privacy',
  terms: 'https://nexora.dev/terms',
  cookies: 'https://nexora.dev/cookies',
} as const

export const REGEX = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  username: /^[a-zA-Z0-9_]{3,20}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  slug: /^[a-z0-9-]+$/,
  url: /^https?:\/\/.+/,
  price: /^\d+(\.\d{1,2})?$/,
} as const

export const LIMITS = {
  maxFileSize: 500 * 1024 * 1024, // 500MB
  maxImageSize: 10 * 1024 * 1024, // 10MB
  maxProductsPerPage: 48,
  maxSearchResults: 100,
  maxUploadsPerMonthFree: 5,
  maxUploadsPerMonthPro: Infinity,
  maxTeamMembersPro: 1,
  maxTeamMembersEnterprise: 10,
  minPasswordLength: 8,
  maxUsernameLength: 20,
  minUsernameLength: 3,
  maxProductTitleLength: 100,
  maxProductDescriptionLength: 5000,
  maxReviewLength: 2000,
  maxBioLength: 500,
} as const