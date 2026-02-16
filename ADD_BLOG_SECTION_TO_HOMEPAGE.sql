-- ============================================
-- ADD BLOG SECTION TO HOMEPAGE
-- ============================================

INSERT INTO page_content (
    page_name,
    section_name,
    content_type,
    order_index,
    is_active,
    content
) VALUES (
    'home',
    'blog',
    'blog',
    6,
    true,
    jsonb_build_object(
        'title', 'Actualités & Conseils',
        'subtitle', 'NOTRE BLOG',
        'description', 'Restez informé des dernières actualités du secteur',
        'limit', 5,
        'showCategories', true,
        'showReadMore', true
    )
);

-- Verify
SELECT 
    id,
    page_name,
    section_name,
    content_type,
    order_index,
    is_active
FROM page_content
WHERE page_name = 'home'
ORDER BY order_index ASC;
