-- ============================================
-- ADD SPANISH LANGUAGE SUPPORT
-- Adds content_es column and translation metadata
-- ============================================

-- Add Spanish content column
ALTER TABLE page_content 
ADD COLUMN IF NOT EXISTS content_es JSONB;

-- Add translation metadata
ALTER TABLE page_content
ADD COLUMN IF NOT EXISTS last_translated_at TIMESTAMP,
ADD COLUMN IF NOT EXISTS translation_source TEXT DEFAULT 'manual',
ADD COLUMN IF NOT EXISTS translation_version INTEGER DEFAULT 1;

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_page_content_es ON page_content USING GIN (content_es);

-- Verify structure
SELECT 
    column_name, 
    data_type, 
    is_nullable
FROM information_schema.columns
WHERE table_name = 'page_content'
ORDER BY ordinal_position;

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Spanish language support added!';
    RAISE NOTICE '';
    RAISE NOTICE '📊 New columns:';
    RAISE NOTICE '   - content_es (JSONB) - Spanish translations';
    RAISE NOTICE '   - last_translated_at - Translation timestamp';
    RAISE NOTICE '   - translation_source - manual/ai';
    RAISE NOTICE '   - translation_version - Version tracking';
    RAISE NOTICE '';
    RAISE NOTICE '🚀 Ready for AI translation!';
END $$;
