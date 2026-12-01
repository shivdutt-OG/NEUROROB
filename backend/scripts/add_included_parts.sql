-- Add the included_parts column to the products table
-- This allows admins to define specific sub-parts that can be purchased individually.
-- We use JSONB to store an array of objects: [{ id, name, price, stock }]

ALTER TABLE products 
ADD COLUMN IF NOT EXISTS included_parts JSONB DEFAULT '[]'::jsonb;
