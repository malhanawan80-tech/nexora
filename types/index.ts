export interface User {
  id: string
  email: string
  username: string
  displayName: string
  avatarUrl?: string
  bio?: string
  website?: string
  twitter?: string
  github?: string
  linkedin?: string
  role: 'user' | 'creator' | 'admin'
  tier: 'free' | 'pro' | 'enterprise'
  stripeCustomerId?: string
  stripeAccountId?: string
  emailVerified: boolean
  createdAt: string
  updatedAt: string
  stats?: UserStats
}

export interface UserStats {
  followersCount: number
  followingCount: number
  productsCount: number
  salesCount: number
  revenue: number
  rating: number
  reviewCount: number
}

export interface Product {
  id: string
  slug: string
  title: string
  description: string
  shortDescription: string
  price: number
  originalPrice?: number
  currency: string
  category: Category
  tags: string[]
  type: ProductType
  files: ProductFile[]
  images: ProductImage[]
  thumbnailUrl: string
  previewUrl?: string
  videoUrl?: string
  creatorId: string
  creator: User
  status: ProductStatus
  featured: boolean
  trending: boolean
  salesCount: number
  viewCount: number
  rating: number
  reviewCount: number
  commissionRate: number
  publishedAt?: string
  createdAt: string
  updatedAt: string
  metadata?: Record<string, unknown>
}

export interface ProductFile {
  id: string
  name: string
  size: number
  type: string
  url: string
  order: number
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  order: number
  width: number
  height: number
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  description?: string
  productCount: number
  parentId?: string
  children?: Category[]
}

export interface ProductType {
  id: string
  name: string
  extension: string
  icon: string
}

export type ProductStatus = 'draft' | 'pending_review' | 'published' | 'rejected' | 'archived'

export interface Review {
  id: string
  productId: string
  userId: string
  user: User
  rating: number
  title: string
  content: string
  verified: boolean
  helpfulCount: number
  createdAt: string
  updatedAt: string
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  user: User
  items: OrderItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  currency: string
  status: OrderStatus
  paymentIntentId?: string
  stripeSessionId?: string
  createdAt: string
  updatedAt: string
  completedAt?: string
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  product: Product
  price: number
  quantity: number
  commissionAmount: number
  creatorEarnings: number
}

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'disputed'

export interface Payout {
  id: string
  creatorId: string
  amount: number
  currency: string
  status: PayoutStatus
  stripeTransferId?: string
  periodStart: string
  periodEnd: string
  createdAt: string
  paidAt?: string
  failedAt?: string
  failureReason?: string
}

export type PayoutStatus = 'pending' | 'processing' | 'paid' | 'failed' | 'cancelled'

export interface Analytics {
  overview: AnalyticsOverview
  revenue: AnalyticsDataPoint[]
  sales: AnalyticsDataPoint[]
  views: AnalyticsDataPoint[]
  conversions: AnalyticsDataPoint[]
  topProducts: TopProductAnalytics[]
  trafficSources: TrafficSource[]
  geographicData: GeographicData[]
  deviceBreakdown: DeviceData[]
}

export interface AnalyticsOverview {
  totalRevenue: number
  totalSales: number
  totalViews: number
  conversionRate: number
  averageOrderValue: number
  revenueChange: number
  salesChange: number
  viewsChange: number
  conversionChange: number
}

export interface AnalyticsDataPoint {
  date: string
  value: number
}

export interface TopProductAnalytics {
  productId: string
  productTitle: string
  thumbnailUrl: string
  revenue: number
  sales: number
  views: number
  conversionRate: number
}

export interface TrafficSource {
  source: string
  visits: number
  percentage: number
}

export interface GeographicData {
  country: string
  countryCode: string
  revenue: number
  sales: number
  percentage: number
}

export interface DeviceData {
  device: string
  visits: number
  percentage: number
}

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  actionUrl?: string
  metadata?: Record<string, unknown>
  createdAt: string
}

export type NotificationType = 'sale' | 'review' | 'follow' | 'payout' | 'system' | 'promotion'

export interface CartItem {
  productId: string
  quantity: number
  price: number
}

export interface SearchFilters {
  query?: string
  category?: string
  type?: string
  priceMin?: number
  priceMax?: number
  sortBy?: string
  page?: number
  limit?: number
  tags?: string[]
  creatorId?: string
}

export interface SearchResult {
  products: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
  facets: SearchFacets
}

export interface SearchFacets {
  categories: { id: string; name: string; count: number }[]
  types: { id: string; name: string; count: number }[]
  priceRanges: { id: string; name: string; count: number }[]
  tags: { id: string; name: string; count: number }[]
}

export interface UploadProgress {
  fileId: string
  fileName: string
  progress: number
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'failed'
  error?: string
  url?: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: ApiError
  meta?: Record<string, unknown>
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface FormState<T> {
  values: T
  errors: Partial<Record<keyof T, string>>
  touched: Partial<Record<keyof T, boolean>>
  dirty: boolean
  submitting: boolean
  submitCount: number
}

export interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info' | 'loading'
  title: string
  message?: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  description?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
}

export interface DropdownProps {
  trigger: React.ReactNode
  content: React.ReactNode
  position?: 'bottom' | 'top' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  offset?: number
}

export interface TableColumn<T> {
  key: string
  header: string
  render?: (row: T) => React.ReactNode
  sortable?: boolean
  width?: string
  align?: 'left' | 'center' | 'right'
}

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
  icon?: React.ReactNode
  description?: string
}

export interface BreadcrumbItem {
  label: string
  href?: string
  icon?: React.ReactNode
}

export interface NavItem {
  label: string
  href: string
  icon?: React.ReactNode
  badge?: string | number
  children?: NavItem[]
  external?: boolean
}

export interface FooterLink {
  label: string
  href: string
  external?: boolean
}

export interface FooterSection {
  title: string
  links: FooterLink[]
}

export interface SocialLink {
  platform: string
  url: string
  icon: React.ReactNode
}

export interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  tags?: string[]
  noIndex?: boolean
  noFollow?: boolean
}

export interface ViewTransitionNames {
  page: string
  header: string
  footer: string
  main: string
}

export interface Theme {
  mode: 'light' | 'dark' | 'system'
  colors: Record<string, string>
}

export interface Preferences {
  theme: Theme
  animations: boolean
  reducedMotion: boolean
  notifications: boolean
  emailNotifications: boolean
  language: string
  currency: string
}