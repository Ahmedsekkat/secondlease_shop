-- ============================================
-- ADD TRUCK CATEGORIES SECTION TO CMS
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
    'truck_categories',
    'categories',
    3,
    true,
    jsonb_build_object(
        'title', 'Nos Catégories de Camions',
        'subtitle', 'TROUVEZ VOTRE CAMION IDÉAL',
        'categories', jsonb_build_array(
            jsonb_build_object(
                'name', 'Super Space Cab',
                'badge', 'Ne manquez pas!',
                'description', 'Découvrez notre sélection de camions Super Space Cab',
                'image', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop',
                'link', '/trucks?cabin=super-space-cab',
                'buttonText', 'Voir les camions'
            ),
            jsonb_build_object(
                'name', 'Space Cab',
                'badge', 'Directement disponible',
                'description', 'Plus de 500 camions Space Cab neufs et d''occasion',
                'image', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
                'link', '/trucks?cabin=space-cab',
                'buttonText', 'En savoir plus'
            ),
            jsonb_build_object(
                'name', 'Low Deck',
                'badge', 'Nouveaux',
                'description', 'Camions Low Deck pour transport spécialisé',
                'image', 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop',
                'link', '/trucks?type=low-deck',
                'buttonText', 'Voir les camions'
            )
        )
    )
);

-- Update order_index for other sections to make room
UPDATE page_content 
SET order_index = order_index + 1 
WHERE page_name = 'home' 
AND order_index >= 3 
AND section_name != 'truck_categories';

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

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Truck Categories section added to CMS!';
    RAISE NOTICE '';
    RAISE NOTICE '📊 Homepage sections order:';
    RAISE NOTICE '   1. hero_slider';
    RAISE NOTICE '   2. features';
    RAISE NOTICE '   3. truck_categories (NEW!)';
    RAISE NOTICE '   4. trucks_showcase';
    RAISE NOTICE '   5. deliveries';
    RAISE NOTICE '   6. testimonials';
    RAISE NOTICE '   7. blog';
END $$;
