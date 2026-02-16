-- ADD MISSING COLUMNS TO LEADS TABLE
-- This fixes the "Could not find the 'num_trucks' column" error

-- Add num_trucks column (alternative name for nombre_camions)
ALTER TABLE leads 
ADD COLUMN IF NOT EXISTS num_trucks INTEGER;

-- Add number_of_trucks column (another alternative)
ALTER TABLE leads 
ADD COLUMN IF NOT EXISTS number_of_trucks INTEGER;

-- Update existing records to populate new columns from nombre_camions
UPDATE leads 
SET num_trucks = nombre_camions,
    number_of_trucks = nombre_camions
WHERE nombre_camions IS NOT NULL;

-- Verify the columns were added
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'leads' 
  AND column_name IN ('num_trucks', 'number_of_trucks', 'nombre_camions');

-- Check a sample record
SELECT id, nombre_camions, num_trucks, number_of_trucks 
FROM leads 
LIMIT 5;
