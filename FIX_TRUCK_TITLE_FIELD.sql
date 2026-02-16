-- ============================================
-- FIX TRUCK TITLE FIELD
-- ============================================
-- This ensures the 'titre' field contains the full truck name
-- as shown in the portal's "Titre du Camion" field

-- The portal shows:
-- "Titre du Camion": "DAF XF 480 - Super Space Cab"
-- This should map to the 'titre' column in the database

-- For the example truck SL-7573633:
-- UPDATE to set titre to the full truck name if it's currently just "Tracteur routier"

-- First, let's see what we have:
SELECT 
  sl_reference,
  marque,
  modele,
  title,
  cabine_version,
  type_cabine
FROM trucks
WHERE sl_reference = 'SL-7573633';

-- If title contains "Tracteur routier" instead of the full name,
-- we need to update it to match the portal

-- Option 1: If you want to construct it from existing fields:
-- UPDATE trucks
-- SET title = CONCAT(marque, ' ', modele, CASE WHEN cabine_version IS NOT NULL THEN CONCAT(' - ', cabine_version) ELSE '' END)
-- WHERE title = 'Tracteur routier' OR title IS NULL;

-- Option 2: Manually set for this specific truck:
UPDATE trucks
SET title = 'DAF XF 480 - Super Space Cab'
WHERE sl_reference = 'SL-7573633';

-- Verify the update:
SELECT 
  sl_reference,
  title,
  marque,
  modele,
  cabine_version
FROM trucks
WHERE sl_reference = 'SL-7573633';

-- ============================================
-- IMPORTANT NOTE:
-- ============================================
-- The 'titre' field in the database should contain the FULL truck name
-- as entered in the portal's "Titre du Camion" field.
-- 
-- Portal Field Mapping:
-- - "Titre du Camion" → database column 'titre'
-- - This should contain: "DAF XF 480 - Super Space Cab"
-- - NOT just "Tracteur routier" (which is the category/type)
