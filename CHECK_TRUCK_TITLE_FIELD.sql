-- Check the trucks table schema to find the correct field for truck title
-- Run this in Supabase SQL Editor

-- 1. Check all column names in trucks table
SELECT column_name, data_type 
FROM information_schema.columns
WHERE table_name = 'trucks'
ORDER BY ordinal_position;

-- 2. Check sample data - SELECT ALL columns for the truck
SELECT *
FROM trucks
WHERE sl_reference = 'SL-7573633'
LIMIT 1;
