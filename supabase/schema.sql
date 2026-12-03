-- Create fields table
CREATE TABLE fields (
  id TEXT PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  location_ar TEXT NOT NULL,
  location_en TEXT NOT NULL,
  city_ar TEXT NOT NULL,
  city_en TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('5-a-side', '7-a-side', '3-a-side', '11-a-side', 'padel')),
  area TEXT NOT NULL,
  price_per_hour INTEGER NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  reviews_count INTEGER NOT NULL,
  image TEXT,
  amenities_ar TEXT[],
  amenities_en TEXT[],
  working_hours TEXT,
  description_ar TEXT,
  description_en TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bookings_mirror table
CREATE TABLE bookings_mirror (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  field_id TEXT NOT NULL REFERENCES fields(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  duration_hours INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  total_price INTEGER NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE fields ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings_mirror ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Allow public read access to fields table for anonymous users
CREATE POLICY "Public read access to fields" ON fields
  FOR SELECT USING (true);

-- No public write access to fields table
CREATE POLICY "No public write access to fields" ON fields
  FOR ALL USING (false);

-- No public access to bookings_mirror table (it's a mirror only)
CREATE POLICY "No public access to bookings_mirror" ON bookings_mirror
  FOR ALL USING (false);