-- Check the structure of page_content table
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'page_content'
ORDER BY ordinal_position;

-- Check existing data
SELECT * FROM page_content LIMIT 5;
