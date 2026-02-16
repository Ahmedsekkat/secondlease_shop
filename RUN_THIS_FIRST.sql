-- ============================================
-- RUN THIS FIRST - Required for AI Translation
-- ============================================

-- Add Spanish and English content columns if they don't exist
ALTER TABLE page_content 
ADD COLUMN IF NOT EXISTS content_en JSONB,
ADD COLUMN IF NOT EXISTS content_es JSONB;

-- Add translation metadata
ALTER TABLE page_content
ADD COLUMN IF NOT EXISTS last_translated_at TIMESTAMP,
ADD COLUMN IF NOT EXISTS translation_source TEXT DEFAULT 'manual';

-- Verify columns exist
SELECT column_name 
FROM information_schema.columns
WHERE table_name = 'page_content'
AND column_name IN ('content_en', 'content_es', 'last_translated_at', 'translation_source');

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Database ready for AI translation!';
    RAISE NOTICE 'You can now use the Auto-Translate button in CMS.';
END $$;
