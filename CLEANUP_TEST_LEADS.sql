-- CLEANUP TEST LEADS AND DUPLICATES
-- This script removes duplicate test leads from the database

-- Option 1: Remove duplicates - Keep only the FIRST occurrence of each email+truck_reference
DELETE FROM leads 
WHERE id NOT IN (
  SELECT MIN(id) 
  FROM leads 
  GROUP BY email, truck_reference
);

-- Option 2: Delete all leads with test email patterns
/*
DELETE FROM leads 
WHERE email LIKE '%test%' 
   OR email LIKE '%@gmail.com%younessaliouane%'
   OR nom_prenom = 'youness'
   OR nom_prenom = 'test';
*/

-- Option 2: Keep only the most recent 10 leads and delete the rest
-- Uncomment if you want to keep some recent leads
/*
DELETE FROM leads 
WHERE id NOT IN (
  SELECT id 
  FROM leads 
  ORDER BY created_at DESC 
  LIMIT 10
);
*/

-- Option 3: Delete all leads with source = 'form' (if all are test data)
-- Uncomment if ALL form submissions are test data
/*
DELETE FROM leads 
WHERE source = 'form';
*/

-- Option 4: Delete ALL leads (nuclear option - use with caution!)
-- Uncomment ONLY if you want to start fresh
/*
DELETE FROM leads;
*/

-- After cleanup, verify the count
SELECT COUNT(*) as remaining_leads FROM leads;
