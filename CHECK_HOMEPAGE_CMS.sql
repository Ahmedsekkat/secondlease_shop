-- Check homepage sections in CMS
SELECT 
    id,
    page_name,
    section_name,
    order_index,
    locale,
    is_active,
    created_at
FROM page_content
WHERE page_name = 'home'
ORDER BY order_index ASC;
