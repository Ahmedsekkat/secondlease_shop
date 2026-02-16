-- ============================================
-- UPDATE TRUCK CATEGORIES WITH BETTER STRUCTURE
-- This creates separate sections for each category
-- So they can be edited individually in the CMS portal
-- ============================================

-- Delete the combined truck_categories section
DELETE FROM page_content WHERE section_name = 'truck_categories';

-- Create individual category sections that can be edited separately

-- 1. Super Space Cab
INSERT INTO page_content (
    page_name,
    section_name,
    content_type,
    order_index,
    is_active,
    content
) VALUES (
    'home',
    'category_super_space_cab',
    'category_card',
    3,
    true,
    jsonb_build_object(
        'name', 'Super Space Cab',
        'badge', 'Ne manquez pas!',
        'description', 'Découvrez notre sélection de camions Super Space Cab',
        'image', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop',
        'link', '/trucks?cabin=super-space-cab',
        'buttonText', 'Voir les camions'
    )
);

-- 2. Space Cab
INSERT INTO page_content (
    page_name,
    section_name,
    content_type,
    order_index,
    is_active,
    content
) VALUES (
    'home',
    'category_space_cab',
    'category_card',
    4,
    true,
    jsonb_build_object(
        'name', 'Space Cab',
        'badge', 'Directement disponible',
        'description', 'Plus de 500 camions Space Cab neufs et d''occasion',
        'image', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
        'link', '/trucks?cabin=space-cab',
        'buttonText', 'En savoir plus'
    )
);

-- 3. Low Deck
INSERT INTO page_content (
    page_name,
    section_name,
    content_type,
    order_index,
    is_active,
    content
) VALUES (
    'home',
    'category_low_deck',
    'category_card',
    5,
    true,
    jsonb_build_object(
        'name', 'Low Deck',
        'badge', 'Nouveaux',
        'description', 'Camions Low Deck pour transport spécialisé',
        'image', 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop',
        'link', '/trucks?type=low-deck',
        'buttonText', 'Voir les camions'
    )
);

-- Update order_index for sections after categories
UPDATE page_content 
SET order_index = order_index + 3
WHERE page_name = 'home' 
AND order_index >= 3
AND section_name NOT LIKE 'category_%';

-- Verify
SELECT 
    id,
    page_name,
    section_name,
    content_type,
    order_index,
    is_active,
    content->>'name' as category_name
FROM page_content
WHERE page_name = 'home'
ORDER BY order_index ASC;

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Truck Categories split into individual sections!';
    RAISE NOTICE '';
    RAISE NOTICE '📊 Each category is now a separate section:';
    RAISE NOTICE '   3. category_super_space_cab';
    RAISE NOTICE '   4. category_space_cab';
    RAISE NOTICE '   5. category_low_deck';
    RAISE NOTICE '';
    RAISE NOTICE '🎨 Each can be edited individually in CMS portal!';
    RAISE NOTICE '   - Edit name, badge, description';
    RAISE NOTICE '   - Change image URL';
    RAISE NOTICE '   - Update button text';
    RAISE NOTICE '   - Modify link';
END $$;
