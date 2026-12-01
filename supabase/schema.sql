-- NEXORA Database Schema
-- Run this in Supabase SQL Editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Custom types
CREATE TYPE user_role AS ENUM ('user', 'creator', 'admin');
CREATE TYPE user_tier AS ENUM ('free', 'pro', 'enterprise');
CREATE TYPE product_status AS ENUM ('draft', 'pending_review', 'published', 'rejected', 'archived');
CREATE TYPE order_status AS ENUM ('pending', 'processing', 'completed', 'failed', 'refunded', 'disputed');
CREATE TYPE payout_status AS ENUM ('pending', 'processing', 'paid', 'failed', 'cancelled');
CREATE TYPE notification_type AS ENUM ('sale', 'review', 'follow', 'payout', 'system', 'promotion');

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  website TEXT,
  twitter TEXT,
  github TEXT,
  linkedin TEXT,
  role user_role DEFAULT 'user',
  tier user_tier DEFAULT 'free',
  stripe_customer_id TEXT,
  stripe_account_id TEXT,
  email_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT NOT NULL,
  description TEXT,
  product_count INTEGER DEFAULT 0,
  parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Product types table
CREATE TABLE product_types (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  extension TEXT NOT NULL,
  icon TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  currency TEXT DEFAULT 'USD',
  category_id UUID NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  type_id UUID NOT NULL REFERENCES product_types(id) ON DELETE RESTRICT,
  creator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status product_status DEFAULT 'draft',
  featured BOOLEAN DEFAULT FALSE,
  trending BOOLEAN DEFAULT FALSE,
  sales_count INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  commission_rate DECIMAL(5, 2) DEFAULT 15.00,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB
);

-- Product files table
CREATE TABLE product_files (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  size BIGINT NOT NULL,
  type TEXT NOT NULL,
  url TEXT NOT NULL,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Product images table
CREATE TABLE product_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt TEXT NOT NULL,
  "order" INTEGER DEFAULT 0,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Product tags table
CREATE TABLE product_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  tag TEXT NOT NULL,
  UNIQUE(product_id, tag)
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, user_id)
);

-- Review helpful votes
CREATE TABLE review_helpful (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(review_id, user_id)
);

-- Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number TEXT UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  subtotal DECIMAL(10, 2) NOT NULL,
  tax DECIMAL(10, 2) NOT NULL DEFAULT 0,
  discount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  status order_status DEFAULT 'pending',
  payment_intent_id TEXT,
  stripe_session_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Order items table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  price DECIMAL(10, 2) NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  commission_amount DECIMAL(10, 2) NOT NULL,
  creator_earnings DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payouts table
CREATE TABLE payouts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  status payout_status DEFAULT 'pending',
  stripe_transfer_id TEXT,
  period_start TIMESTAMPTZ NOT NULL,
  period_end TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  paid_at TIMESTAMPTZ,
  failed_at TIMESTAMPTZ,
  failure_reason TEXT
);

-- Notifications table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type notification_type NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  action_url TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Follows table
CREATE TABLE follows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  follower_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  following_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

-- Collections table
CREATE TABLE collections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  is_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Collection items table
CREATE TABLE collection_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  collection_id UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(collection_id, product_id)
);

-- Indexes for performance
CREATE INDEX idx_profiles_username ON profiles(username);
CREATE INDEX idx_profiles_tier ON profiles(tier);
CREATE INDEX idx_products_creator_id ON products(creator_id);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_featured ON products(featured) WHERE featured = TRUE;
CREATE INDEX idx_products_trending ON products(trending) WHERE trending = TRUE;
CREATE INDEX idx_products_published_at ON products(published_at DESC);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_rating ON products(rating DESC);
CREATE INDEX idx_products_sales_count ON products(sales_count DESC);
CREATE INDEX idx_product_files_product_id ON product_files(product_id);
CREATE INDEX idx_product_images_product_id ON product_images(product_id);
CREATE INDEX idx_product_tags_product_id ON product_tags(product_id);
CREATE INDEX idx_product_tags_tag ON product_tags(tag);
CREATE INDEX idx_reviews_product_id ON reviews(product_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_payouts_creator_id ON payouts(creator_id);
CREATE INDEX idx_payouts_status ON payouts(status);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read) WHERE read = FALSE;
CREATE INDEX idx_follows_follower_id ON follows(follower_id);
CREATE INDEX idx_follows_following_id ON follows(following_id);
CREATE INDEX idx_collections_user_id ON collections(user_id);
CREATE INDEX idx_collection_items_collection_id ON collection_items(collection_id);
CREATE INDEX idx_collection_items_product_id ON collection_items(product_id);

-- Full-text search index
CREATE INDEX idx_products_search ON products USING GIN (
  to_tsvector('english', title || ' ' || description || ' ' || short_description)
);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_collections_updated_at BEFORE UPDATE ON collections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE review_helpful ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (TRUE);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Categories policies (public read)
CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (TRUE);

-- Product types policies (public read)
CREATE POLICY "Product types are viewable by everyone" ON product_types
  FOR SELECT USING (TRUE);

-- Products policies
CREATE POLICY "Published products are viewable by everyone" ON products
  FOR SELECT USING (status = 'published');

CREATE POLICY "Creators can view their own products" ON products
  FOR SELECT USING (auth.uid() = creator_id);

CREATE POLICY "Admins can view all products" ON products
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Creators can insert their own products" ON products
  FOR INSERT WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Creators can update their own products" ON products
  FOR UPDATE USING (auth.uid() = creator_id);

CREATE POLICY "Creators can delete their own products" ON products
  FOR DELETE USING (auth.uid() = creator_id);

-- Product files policies
CREATE POLICY "Product files viewable by product owner or published" ON product_files
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = product_files.product_id
      AND (products.status = 'published' OR products.creator_id = auth.uid())
    )
  );

CREATE POLICY "Creators can manage their product files" ON product_files
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = product_files.product_id
      AND products.creator_id = auth.uid()
    )
  );

-- Product images policies
CREATE POLICY "Product images viewable by product owner or published" ON product_images
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = product_images.product_id
      AND (products.status = 'published' OR products.creator_id = auth.uid())
    )
  );

CREATE POLICY "Creators can manage their product images" ON product_images
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = product_images.product_id
      AND products.creator_id = auth.uid()
    )
  );

-- Product tags policies
CREATE POLICY "Product tags viewable by product owner or published" ON product_tags
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = product_tags.product_id
      AND (products.status = 'published' OR products.creator_id = auth.uid())
    )
  );

CREATE POLICY "Creators can manage their product tags" ON product_tags
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = product_tags.product_id
      AND products.creator_id = auth.uid()
    )
  );

-- Reviews policies
CREATE POLICY "Reviews are viewable by everyone for published products" ON reviews
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = reviews.product_id
      AND products.status = 'published'
    )
  );

CREATE POLICY "Users can insert reviews for purchased products" ON reviews
  FOR INSERT WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
      SELECT 1 FROM order_items
      JOIN orders ON orders.id = order_items.order_id
      WHERE order_items.product_id = reviews.product_id
      AND orders.user_id = auth.uid()
      AND orders.status = 'completed'
    )
  );

CREATE POLICY "Users can update their own reviews" ON reviews
  FOR UPDATE USING (auth.uid() = user_id);

-- Review helpful policies
CREATE POLICY "Review helpful votes are viewable by everyone" ON review_helpful
  FOR SELECT USING (TRUE);

CREATE POLICY "Users can vote on reviews" ON review_helpful
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove their votes" ON review_helpful
  FOR DELETE USING (auth.uid() = user_id);

-- Orders policies
CREATE POLICY "Users can view their own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Creators can view orders for their products" ON orders
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM order_items
      JOIN products ON products.id = order_items.product_id
      WHERE order_items.order_id = orders.id
      AND products.creator_id = auth.uid()
    )
  );

CREATE POLICY "System can create orders" ON orders
  FOR INSERT WITH CHECK (TRUE);

-- Order items policies
CREATE POLICY "Users can view their own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Creators can view order items for their products" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM products
      WHERE products.id = order_items.product_id
      AND products.creator_id = auth.uid()
    )
  );

-- Payouts policies
CREATE POLICY "Creators can view their own payouts" ON payouts
  FOR SELECT USING (auth.uid() = creator_id);

-- Notifications policies
CREATE POLICY "Users can view their own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can create notifications" ON notifications
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Users can update their own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- Follows policies
CREATE POLICY "Follows are viewable by everyone" ON follows
  FOR SELECT USING (TRUE);

CREATE POLICY "Users can follow others" ON follows
  FOR INSERT WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow" ON follows
  FOR DELETE USING (auth.uid() = follower_id);

-- Collections policies
CREATE POLICY "Public collections are viewable by everyone" ON collections
  FOR SELECT USING (is_public = TRUE);

CREATE POLICY "Users can view their own collections" ON collections
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own collections" ON collections
  FOR ALL USING (auth.uid() = user_id);

-- Collection items policies
CREATE POLICY "Collection items viewable per collection rules" ON collection_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM collections
      WHERE collections.id = collection_items.collection_id
      AND (collections.is_public = TRUE OR collections.user_id = auth.uid())
    )
  );

CREATE POLICY "Users can manage their collection items" ON collection_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM collections
      WHERE collections.id = collection_items.collection_id
      AND collections.user_id = auth.uid()
    )
  );

-- Functions for common operations

-- Get product with all details
CREATE OR REPLACE FUNCTION get_product_with_details(product_id UUID)
RETURNS TABLE (
  id UUID,
  slug TEXT,
  title TEXT,
  description TEXT,
  short_description TEXT,
  price DECIMAL(10, 2),
  original_price DECIMAL(10, 2),
  currency TEXT,
  category_id UUID,
  type_id UUID,
  creator_id UUID,
  status product_status,
  featured BOOLEAN,
  trending BOOLEAN,
  sales_count INTEGER,
  view_count INTEGER,
  rating DECIMAL(3, 2),
  review_count INTEGER,
  commission_rate DECIMAL(5, 2),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ,
  metadata JSONB,
  category_name TEXT,
  category_slug TEXT,
  category_icon TEXT,
  type_name TEXT,
  type_extension TEXT,
  type_icon TEXT,
  creator_username TEXT,
  creator_display_name TEXT,
  creator_avatar_url TEXT,
  creator_tier user_tier,
  files JSONB,
  images JSONB,
  tags TEXT[]
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id,
    p.slug,
    p.title,
    p.description,
    p.short_description,
    p.price,
    p.original_price,
    p.currency,
    p.category_id,
    p.type_id,
    p.creator_id,
    p.status,
    p.featured,
    p.trending,
    p.sales_count,
    p.view_count,
    p.rating,
    p.review_count,
    p.commission_rate,
    p.published_at,
    p.created_at,
    p.updated_at,
    p.metadata,
    c.name AS category_name,
    c.slug AS category_slug,
    c.icon AS category_icon,
    pt.name AS type_name,
    pt.extension AS type_extension,
    pt.icon AS type_icon,
    pr.username AS creator_username,
    pr.display_name AS creator_display_name,
    pr.avatar_url AS creator_avatar_url,
    pr.tier AS creator_tier,
    (
      SELECT jsonb_agg(jsonb_build_object(
        'id', pf.id,
        'name', pf.name,
        'size', pf.size,
        'type', pf.type,
        'url', pf.url,
        'order', pf."order"
      ) ORDER BY pf."order")
      FROM product_files pf
      WHERE pf.product_id = p.id
    ) AS files,
    (
      SELECT jsonb_agg(jsonb_build_object(
        'id', pi.id,
        'url', pi.url,
        'alt', pi.alt,
        'order', pi."order",
        'width', pi.width,
        'height', pi.height
      ) ORDER BY pi."order")
      FROM product_images pi
      WHERE pi.product_id = p.id
    ) AS images,
    (
      SELECT array_agg(tag ORDER BY tag)
      FROM product_tags
      WHERE product_id = p.id
    ) AS tags
  FROM products p
  JOIN categories c ON c.id = p.category_id
  JOIN product_types pt ON pt.id = p.type_id
  JOIN profiles pr ON pr.id = p.creator_id
  WHERE p.id = product_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Search products function
CREATE OR REPLACE FUNCTION search_products(
  search_query TEXT DEFAULT '',
  category_filter UUID DEFAULT NULL,
  type_filter UUID DEFAULT NULL,
  price_min DECIMAL(10, 2) DEFAULT NULL,
  price_max DECIMAL(10, 2) DEFAULT NULL,
  sort_by TEXT DEFAULT 'newest',
  page INTEGER DEFAULT 1,
  limit INTEGER DEFAULT 20
)
RETURNS SETOF products AS $$
DECLARE
  offset_val INTEGER := (page - 1) * limit;
  order_clause TEXT;
BEGIN
  CASE sort_by
    WHEN 'newest' THEN order_clause := 'p.created_at DESC';
    WHEN 'popular' THEN order_clause := 'p.sales_count DESC';
    WHEN 'rating' THEN order_clause := 'p.rating DESC';
    WHEN 'price-low' THEN order_clause := 'p.price ASC';
    WHEN 'price-high' THEN order_clause := 'p.price DESC';
    WHEN 'trending' THEN order_clause := '(p.sales_count * 0.5 + p.view_count * 0.3 + p.rating * 10 * 0.2) DESC';
    ELSE order_clause := 'p.created_at DESC';
  END CASE;

  RETURN QUERY EXECUTE format(
    'SELECT p.* FROM products p
     WHERE p.status = ''published''
     %s
     %s
     %s
     %s
     %s
     ORDER BY %s
     LIMIT %s OFFSET %s',
    CASE WHEN search_query <> '' THEN format('AND (p.title ILIKE %L OR p.description ILIKE %L OR p.short_description ILIKE %L)', '%' || search_query || '%', '%' || search_query || '%', '%' || search_query || '%') ELSE '' END,
    CASE WHEN category_filter IS NOT NULL THEN format('AND p.category_id = %L', category_filter) ELSE '' END,
    CASE WHEN type_filter IS NOT NULL THEN format('AND p.type_id = %L', type_filter) ELSE '' END,
    CASE WHEN price_min IS NOT NULL THEN format('AND p.price >= %s', price_min) ELSE '' END,
    CASE WHEN price_max IS NOT NULL THEN format('AND p.price <= %s', price_max) ELSE '' END,
    order_clause,
    limit,
    offset_val
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Increment product view count
CREATE OR REPLACE FUNCTION increment_product_view(product_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE products
  SET view_count = view_count + 1
  WHERE id = product_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Calculate trending score
CREATE OR REPLACE FUNCTION calculate_trending_score(product_id UUID)
RETURNS NUMERIC AS $$
DECLARE
  product_record RECORD;
  days_since_published INTEGER;
  score NUMERIC;
BEGIN
  SELECT * INTO product_record
  FROM products
  WHERE id = product_id;

  IF product_record.published_at IS NULL THEN
    RETURN 0;
  END IF;

  days_since_published := EXTRACT(DAY FROM (NOW() - product_record.published_at))::INTEGER;
  IF days_since_published = 0 THEN days_since_published := 1; END IF;

  score := (product_record.sales_count::NUMERIC * 10 +
            product_record.view_count::NUMERIC * 0.1 +
            product_record.rating * 50 +
            product_record.review_count::NUMERIC * 5) /
           (days_since_published ^ 0.5);

  RETURN score;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get creator stats
CREATE OR REPLACE FUNCTION get_creator_stats(creator_id UUID)
RETURNS TABLE (
  user_id UUID,
  followers_count BIGINT,
  following_count BIGINT,
  products_count BIGINT,
  sales_count BIGINT,
  revenue NUMERIC,
  rating NUMERIC,
  review_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    pr.id AS user_id,
    (SELECT COUNT(*) FROM follows WHERE following_id = pr.id) AS followers_count,
    (SELECT COUNT(*) FROM follows WHERE follower_id = pr.id) AS following_count,
    (SELECT COUNT(*) FROM products WHERE creator_id = pr.id AND status = 'published') AS products_count,
    (SELECT COALESCE(SUM(oi.quantity), 0)
     FROM order_items oi
     JOIN orders o ON o.id = oi.order_id
     JOIN products p ON p.id = oi.product_id
     WHERE p.creator_id = pr.id AND o.status = 'completed') AS sales_count,
    (SELECT COALESCE(SUM(oi.creator_earnings), 0)
     FROM order_items oi
     JOIN orders o ON o.id = oi.order_id
     JOIN products p ON p.id = oi.product_id
     WHERE p.creator_id = pr.id AND o.status = 'completed') AS revenue,
    (SELECT COALESCE(AVG(r.rating), 0)
     FROM reviews r
     JOIN products p ON p.id = r.product_id
     WHERE p.creator_id = pr.id) AS rating,
    (SELECT COUNT(*)
     FROM reviews r
     JOIN products p ON p.id = r.product_id
     WHERE p.creator_id = pr.id) AS review_count
  FROM profiles pr
  WHERE pr.id = creator_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to update product rating when review is added/updated
CREATE OR REPLACE FUNCTION update_product_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE products
  SET
    rating = (
      SELECT COALESCE(AVG(rating), 0)::DECIMAL(3,2)
      FROM reviews
      WHERE product_id = NEW.product_id
    ),
    review_count = (
      SELECT COUNT(*)
      FROM reviews
      WHERE product_id = NEW.product_id
    )
  WHERE id = NEW.product_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trigger_update_product_rating
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW EXECUTE FUNCTION update_product_rating();

-- Trigger to create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, username, display_name, role, tier)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
    'user',
    'free'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Seed data for categories
INSERT INTO categories (name, slug, icon, description) VALUES
  ('Templates', 'templates', 'layout-template', 'Ready-to-use templates for various platforms'),
  ('Designs', 'designs', 'palette', 'UI designs, illustrations, and graphic assets'),
  ('Tools', 'tools', 'wrench', 'Productivity tools, plugins, and utilities'),
  ('UI Kits', 'ui-kits', 'layers', 'Complete design systems and component libraries'),
  ('Icons', 'icons', 'square-pen', 'Icon sets and individual icons'),
  ('Fonts', 'fonts', 'type', 'Custom fonts and typography packs'),
  ('3D Assets', '3d-assets', 'box', '3D models, scenes, and assets'),
  ('Code', 'code', 'code', 'Code snippets, boilerplates, and starter kits')
ON CONFLICT (slug) DO NOTHING;

-- Seed data for product types
INSERT INTO product_types (name, extension, icon) VALUES
  ('Figma', '.fig', 'figma'),
  ('Sketch', '.sketch', 'sketch'),
  ('Adobe XD', '.xd', 'adobe'),
  ('Photoshop', '.psd', 'photoshop'),
  ('Illustrator', '.ai', 'illustrator'),
  ('HTML/CSS', '.zip', 'html'),
  ('React', '.zip', 'react'),
  ('Vue', '.zip', 'vue'),
  ('Notion', '.json', 'notion'),
  ('Framer', '.framer', 'framer'),
  ('Webflow', '.zip', 'webflow'),
  ('Other', '', 'file')
ON CONFLICT DO NOTHING;

-- Update product counts for categories
UPDATE categories c
SET product_count = (
  SELECT COUNT(*)
  FROM products p
  WHERE p.category_id = c.id AND p.status = 'published'
);