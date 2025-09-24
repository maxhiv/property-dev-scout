-- Spatial indexes
CREATE INDEX IF NOT EXISTS parcel_geom_gix ON parcel USING GIST (geom);
CREATE INDEX IF NOT EXISTS parcel_centroid_gix ON parcel USING GIST (centroid);

-- Search/fk indexes
CREATE INDEX IF NOT EXISTS parcel_apn_idx ON parcel (apn);
CREATE INDEX IF NOT EXISTS ownership_parcel_idx ON ownership (parcel_id);
CREATE INDEX IF NOT EXISTS contact_owner_idx ON contact (ownership_id);
CREATE INDEX IF NOT EXISTS listing_parcel_idx ON listing_signal (parcel_id);
CREATE INDEX IF NOT EXISTS prospect_parcel_idx ON outreach_prospect (parcel_id);
