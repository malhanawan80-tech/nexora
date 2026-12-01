export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          username: string
          display_name: string
          avatar_url: string | null
          bio: string | null
          website: string | null
          twitter: string | null
          github: string | null
          linkedin: string | null
          role: 'user' | 'creator' | 'admin'
          tier: 'free' | 'pro' | 'enterprise'
          stripe_customer_id: string | null
          stripe_account_id: string | null
          email_verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          username: string
          display_name: string
          avatar_url?: string | null
          bio?: string | null
          website?: string | null
          twitter?: string | null
          github?: string | null
          linkedin?: string | null
          role?: 'user' | 'creator' | 'admin'
          tier?: 'free' | 'pro' | 'enterprise'
          stripe_customer_id?: string | null
          stripe_account_id?: string | null
          email_verified?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          username?: string
          display_name?: string
          avatar_url?: string | null
          bio?: string | null
          website?: string | null
          twitter?: string | null
          github?: string | null
          linkedin?: string | null
          role?: 'user' | 'creator' | 'admin'
          tier?: 'free' | 'pro' | 'enterprise'
          stripe_customer_id?: string | null
          stripe_account_id?: string | null
          email_verified?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          icon: string
          description: string | null
          product_count: number
          parent_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          icon: string
          description?: string | null
          product_count?: number
          parent_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          icon?: string
          description?: string | null
          product_count?: number
          parent_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      product_types: {
        Row: {
          id: string
          name: string
          extension: string
          icon: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          extension: string
          icon: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          extension?: string
          icon?: string
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          slug: string
          title: string
          description: string
          short_description: string
          price: number
          original_price: number | null
          currency: string
          category_id: string
          type_id: string
          creator_id: string
          status: 'draft' | 'pending_review' | 'published' | 'rejected' | 'archived'
          featured: boolean
          trending: boolean
          sales_count: number
          view_count: number
          rating: number
          review_count: number
          commission_rate: number
          published_at: string | null
          created_at: string
          updated_at: string
          metadata: Json | null
        }
        Insert: {
          id?: string
          slug: string
          title: string
          description: string
          short_description: string
          price: number
          original_price?: number | null
          currency?: string
          category_id: string
          type_id: string
          creator_id: string
          status?: 'draft' | 'pending_review' | 'published' | 'rejected' | 'archived'
          featured?: boolean
          trending?: boolean
          sales_count?: number
          view_count?: number
          rating?: number
          review_count?: number
          commission_rate?: number
          published_at?: string | null
          created_at?: string
          updated_at?: string
          metadata?: Json | null
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          description?: string
          short_description?: string
          price?: number
          original_price?: number | null
          currency?: string
          category_id?: string
          type_id?: string
          creator_id?: string
          status?: 'draft' | 'pending_review' | 'published' | 'rejected' | 'archived'
          featured?: boolean
          trending?: boolean
          sales_count?: number
          view_count?: number
          rating?: number
          review_count?: number
          commission_rate?: number
          published_at?: string | null
          created_at?: string
          updated_at?: string
          metadata?: Json | null
        }
      }
      product_files: {
        Row: {
          id: string
          product_id: string
          name: string
          size: number
          type: string
          url: string
          order: number
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          name: string
          size: number
          type: string
          url: string
          order?: number
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          name?: string
          size?: number
          type?: string
          url?: string
          order?: number
          created_at?: string
        }
      }
      product_images: {
        Row: {
          id: string
          product_id: string
          url: string
          alt: string
          order: number
          width: number
          height: number
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          url: string
          alt: string
          order?: number
          width: number
          height: number
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          url?: string
          alt?: string
          order?: number
          width?: number
          height?: number
          created_at?: string
        }
      }
      product_tags: {
        Row: {
          id: string
          product_id: string
          tag: string
        }
        Insert: {
          id?: string
          product_id: string
          tag: string
        }
        Update: {
          id?: string
          product_id?: string
          tag?: string
        }
      }
      reviews: {
        Row: {
          id: string
          product_id: string
          user_id: string
          rating: number
          title: string
          content: string
          verified: boolean
          helpful_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          product_id: string
          user_id: string
          rating: number
          title: string
          content: string
          verified?: boolean
          helpful_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          user_id?: string
          rating?: number
          title?: string
          content?: string
          verified?: boolean
          helpful_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      review_helpful: {
        Row: {
          id: string
          review_id: string
          user_id: string
          created_at: string
        }
        Insert: {
          id?: string
          review_id: string
          user_id: string
          created_at?: string
        }
        Update: {
          id?: string
          review_id?: string
          user_id?: string
          created_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          order_number: string
          user_id: string
          subtotal: number
          tax: number
          discount: number
          total: number
          currency: string
          status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'disputed'
          payment_intent_id: string | null
          stripe_session_id: string | null
          created_at: string
          updated_at: string
          completed_at: string | null
        }
        Insert: {
          id?: string
          order_number: string
          user_id: string
          subtotal: number
          tax: number
          discount: number
          total: number
          currency?: string
          status?: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'disputed'
          payment_intent_id?: string | null
          stripe_session_id?: string | null
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
        Update: {
          id?: string
          order_number?: string
          user_id?: string
          subtotal?: number
          tax?: number
          discount?: number
          total?: number
          currency?: string
          status?: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'disputed'
          payment_intent_id?: string | null
          stripe_session_id?: string | null
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          price: number
          quantity: number
          commission_amount: number
          creator_earnings: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          product_id: string
          price: number
          quantity: number
          commission_amount: number
          creator_earnings: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          price?: number
          quantity?: number
          commission_amount?: number
          creator_earnings?: number
          created_at?: string
        }
      }
      payouts: {
        Row: {
          id: string
          creator_id: string
          amount: number
          currency: string
          status: 'pending' | 'processing' | 'paid' | 'failed' | 'cancelled'
          stripe_transfer_id: string | null
          period_start: string
          period_end: string
          created_at: string
          paid_at: string | null
          failed_at: string | null
          failure_reason: string | null
        }
        Insert: {
          id?: string
          creator_id: string
          amount: number
          currency?: string
          status?: 'pending' | 'processing' | 'paid' | 'failed' | 'cancelled'
          stripe_transfer_id?: string | null
          period_start: string
          period_end: string
          created_at?: string
          paid_at?: string | null
          failed_at?: string | null
          failure_reason?: string | null
        }
        Update: {
          id?: string
          creator_id?: string
          amount?: number
          currency?: string
          status?: 'pending' | 'processing' | 'paid' | 'failed' | 'cancelled'
          stripe_transfer_id?: string | null
          period_start?: string
          period_end?: string
          created_at?: string
          paid_at?: string | null
          failed_at?: string | null
          failure_reason?: string | null
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: 'sale' | 'review' | 'follow' | 'payout' | 'system' | 'promotion'
          title: string
          message: string
          read: boolean
          action_url: string | null
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: 'sale' | 'review' | 'follow' | 'payout' | 'system' | 'promotion'
          title: string
          message: string
          read?: boolean
          action_url?: string | null
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'sale' | 'review' | 'follow' | 'payout' | 'system' | 'promotion'
          title?: string
          message?: string
          read?: boolean
          action_url?: string | null
          metadata?: Json | null
          created_at?: string
        }
      }
      follows: {
        Row: {
          id: string
          follower_id: string
          following_id: string
          created_at: string
        }
        Insert: {
          id?: string
          follower_id: string
          following_id: string
          created_at?: string
        }
        Update: {
          id?: string
          follower_id?: string
          following_id?: string
          created_at?: string
        }
      }
      collections: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          is_public: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      collection_items: {
        Row: {
          id: string
          collection_id: string
          product_id: string
          created_at: string
        }
        Insert: {
          id?: string
          collection_id: string
          product_id: string
          created_at?: string
        }
        Update: {
          id?: string
          collection_id?: string
          product_id?: string
          created_at?: string
        }
      }
    }
    Views: {
      product_with_details: {
        Row: {
          id: string
          slug: string
          title: string
          description: string
          short_description: string
          price: number
          original_price: number | null
          currency: string
          category_id: string
          type_id: string
          creator_id: string
          status: 'draft' | 'pending_review' | 'published' | 'rejected' | 'archived'
          featured: boolean
          trending: boolean
          sales_count: number
          view_count: number
          rating: number
          review_count: number
          commission_rate: number
          published_at: string | null
          created_at: string
          updated_at: string
          metadata: Json | null
          category_name: string
          category_slug: string
          category_icon: string
          type_name: string
          type_extension: string
          type_icon: string
          creator_username: string
          creator_display_name: string
          creator_avatar_url: string | null
          creator_tier: 'free' | 'pro' | 'enterprise'
          files: Json[]
          images: Json[]
          tags: string[]
        }
      }
      creator_stats: {
        Row: {
          user_id: string
          followers_count: number
          following_count: number
          products_count: number
          sales_count: number
          revenue: number
          rating: number
          review_count: number
        }
      }
    }
    Functions: {
      get_product_with_details: {
        Args: { product_id: string }
        Returns: Database['public']['Views']['product_with_details']['Row']
      }
      search_products: {
        Args: {
          search_query: string
          category_filter: string | null
          type_filter: string | null
          price_min: number | null
          price_max: number | null
          sort_by: string
          page: number
          limit: number
        }
        Returns: Database['public']['Views']['product_with_details']['Row'][]
      }
      increment_product_view: {
        Args: { product_id: string }
        Returns: void
      }
      calculate_trending_score: {
        Args: { product_id: string }
        Returns: number
      }
      get_creator_stats: {
        Args: { creator_id: string }
        Returns: Database['public']['Views']['creator_stats']['Row']
      }
    }
    Enums: {
      user_role: 'user' | 'creator' | 'admin'
      user_tier: 'free' | 'pro' | 'enterprise'
      product_status: 'draft' | 'pending_review' | 'published' | 'rejected' | 'archived'
      order_status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded' | 'disputed'
      payout_status: 'pending' | 'processing' | 'paid' | 'failed' | 'cancelled'
      notification_type: 'sale' | 'review' | 'follow' | 'payout' | 'system' | 'promotion'
    }
    CompositeTypes: {
      _: never
    }
  }
}