-- Safe pricing migration for the products table.
-- This preserves the original product.price field for backward compatibility,
-- and adds GST-aware fields without breaking existing product records.

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS price_without_gst NUMERIC(12, 2),
  ADD COLUMN IF NOT EXISTS gst_percentage NUMERIC(5, 2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS price_with_gst NUMERIC(12, 2);

UPDATE products
SET
  price_without_gst = COALESCE(price_without_gst, price),
  gst_percentage = COALESCE(gst_percentage, 0),
  price_with_gst = COALESCE(price_with_gst, ROUND(price * (1 + COALESCE(gst_percentage, 0) / 100), 2))
WHERE price_without_gst IS NULL
   OR gst_percentage IS NULL
   OR price_with_gst IS NULL;

-- Optional validation to keep pricing values safe.
ALTER TABLE products
  DROP CONSTRAINT IF EXISTS products_price_without_gst_non_negative,
  DROP CONSTRAINT IF EXISTS products_gst_percentage_non_negative;

ALTER TABLE products
  ADD CONSTRAINT products_price_without_gst_non_negative CHECK (price_without_gst IS NULL OR price_without_gst >= 0),
  ADD CONSTRAINT products_gst_percentage_non_negative CHECK (gst_percentage IS NULL OR gst_percentage >= 0);
