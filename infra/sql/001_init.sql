-- Enable PostGIS
CREATE EXTENSION IF NOT EXISTS postgis;

-- Core tables
CREATE TABLE IF NOT EXISTS parcel (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  apn TEXT,
  geom GEOMETRY(MULTIPOLYGON, 4326),
  centroid GEOMETRY(POINT, 4326),
  address_norm TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  county_fips TEXT,
  acreage NUMERIC,
  land_use TEXT,
  zoning TEXT,
  last_sale_price NUMERIC,
  last_sale_date DATE,
  source_confidence NUMERIC DEFAULT 0,
  first_seen_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS parcel_source (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parcel_id UUID REFERENCES parcel(id) ON DELETE CASCADE,
  source TEXT NOT NULL,
  payload_json JSONB NOT NULL,
  ingested_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  hash TEXT,
  status TEXT
);

CREATE TABLE IF NOT EXISTS ownership (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parcel_id UUID REFERENCES parcel(id) ON DELETE CASCADE,
  owner_name_norm TEXT,
  owner_type TEXT,
  mailing_address_norm TEXT,
  state_of_incorp TEXT,
  confidence_score NUMERIC DEFAULT 0,
  first_seen_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ownership_id UUID REFERENCES ownership(id) ON DELETE CASCADE,
  channel TEXT,
  value TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  verification_method TEXT,
  dncl_status TEXT,
  confidence_score NUMERIC DEFAULT 0,
  last_verified_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS listing_signal (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parcel_id UUID REFERENCES parcel(id) ON DELETE CASCADE,
  platform TEXT,
  status TEXT,
  price NUMERIC,
  dom INTEGER,
  url TEXT,
  scraped_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS market_context (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parcel_id UUID REFERENCES parcel(id) ON DELETE CASCADE,
  radius_m INTEGER,
  population INTEGER,
  households INTEGER,
  median_income NUMERIC,
  poi_counts_json JSONB,
  drive_times_json JSONB,
  schools_json JSONB,
  risk_json JSONB,
  computed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS outreach_prospect (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parcel_id UUID REFERENCES parcel(id) ON DELETE CASCADE,
  ownership_id UUID REFERENCES ownership(id) ON DELETE CASCADE,
  status TEXT,
  score NUMERIC,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS outreach_event (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prospect_id UUID REFERENCES outreach_prospect(id) ON DELETE CASCADE,
  channel TEXT,
  template_id TEXT,
  payload JSONB,
  sent_at TIMESTAMP WITH TIME ZONE,
  response_at TIMESTAMP WITH TIME ZONE,
  result TEXT
);

CREATE TABLE IF NOT EXISTS audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor TEXT,
  action TEXT,
  entity_type TEXT,
  entity_id UUID,
  meta_json JSONB,
  ts TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
