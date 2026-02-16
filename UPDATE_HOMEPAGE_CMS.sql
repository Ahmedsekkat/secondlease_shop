-- ============================================
-- UPDATE HOMEPAGE CMS SECTIONS
-- This script updates the homepage sections to match the modern website design
-- ============================================

-- First, let's clear existing homepage sections (optional - comment out if you want to keep old data)
-- DELETE FROM page_content WHERE page_name = 'home';

-- ============================================
-- 1. HERO SLIDER SECTION
-- ============================================
INSERT INTO page_content (
    page_name,
    section_name,
    order_index,
    locale,
    is_active,
    content
) VALUES (
    'home',
    'hero_slider',
    1,
    'fr',
    true,
    jsonb_build_object(
        'slides', jsonb_build_array(
            jsonb_build_object(
                'title', 'Prenez une longueur d''avance',
                'subtitle', 'avec Second Lease',
                'description', 'Trouvez le véhicule idéal pour votre entreprise',
                'image', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=1080&fit=crop',
                'ctaText', 'Voir le Stock',
                'ctaLink', '/trucks'
            ),
            jsonb_build_object(
                'title', 'Plus de 500 Camions',
                'subtitle', 'en Stock',
                'description', 'Découvrez notre sélection de véhicules professionnels',
                'image', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&h=1080&fit=crop',
                'ctaText', 'Découvrir',
                'ctaLink', '/trucks'
            ),
            jsonb_build_object(
                'title', 'Qualité Premium',
                'subtitle', 'Prix Compétitifs',
                'description', 'Tous nos véhicules sont inspectés et certifiés',
                'image', 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=1920&h=1080&fit=crop',
                'ctaText', 'Contactez-nous',
                'ctaLink', '/contact'
            )
        )
    )
)
ON CONFLICT (page_name, section_name, locale) 
DO UPDATE SET
    content = EXCLUDED.content,
    order_index = EXCLUDED.order_index,
    is_active = EXCLUDED.is_active,
    updated_at = NOW();

-- ============================================
-- 2. FEATURES SECTION
-- ============================================
INSERT INTO page_content (
    page_name,
    section_name,
    order_index,
    locale,
    is_active,
    content
) VALUES (
    'home',
    'features',
    2,
    'fr',
    true,
    jsonb_build_object(
        'title', 'Pourquoi Choisir Second Lease',
        'subtitle', 'NOTRE EXPERTISE',
        'features', jsonb_build_array(
            jsonb_build_object(
                'icon', 'Shield',
                'title', 'Garantie Incluse',
                'description', 'Tous nos véhicules sont garantis jusqu''à 1 an'
            ),
            jsonb_build_object(
                'icon', 'Truck',
                'title', 'Large Sélection',
                'description', 'Plus de 500 camions disponibles en stock'
            ),
            jsonb_build_object(
                'icon', 'CheckCircle',
                'title', 'Inspection Complète',
                'description', 'Chaque véhicule est inspecté par nos experts'
            ),
            jsonb_build_object(
                'icon', 'CreditCard',
                'title', 'Financement Flexible',
                'description', 'Solutions de financement adaptées à vos besoins'
            )
        )
    )
)
ON CONFLICT (page_name, section_name, locale) 
DO UPDATE SET
    content = EXCLUDED.content,
    order_index = EXCLUDED.order_index,
    is_active = EXCLUDED.is_active,
    updated_at = NOW();

-- ============================================
-- 3. TRUCKS SHOWCASE SECTION
-- ============================================
INSERT INTO page_content (
    page_name,
    section_name,
    order_index,
    locale,
    is_active,
    content
) VALUES (
    'home',
    'trucks_showcase',
    3,
    'fr',
    true,
    jsonb_build_object(
        'title', 'Nos Camions Disponibles',
        'subtitle', 'Découvrez notre sélection de véhicules professionnels',
        'limit', 4
    )
)
ON CONFLICT (page_name, section_name, locale) 
DO UPDATE SET
    content = EXCLUDED.content,
    order_index = EXCLUDED.order_index,
    is_active = EXCLUDED.is_active,
    updated_at = NOW();

-- ============================================
-- 4. DELIVERIES SECTION
-- ============================================
INSERT INTO page_content (
    page_name,
    section_name,
    order_index,
    locale,
    is_active,
    content
) VALUES (
    'home',
    'deliveries',
    4,
    'fr',
    true,
    jsonb_build_object(
        'title', 'Livraisons Récentes',
        'subtitle', 'NOS DERNIÈRES LIVRAISONS',
        'description', 'Découvrez nos dernières livraisons à travers le Maroc',
        'deliveries', jsonb_build_array(
            jsonb_build_object(
                'image', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop',
                'truck', 'DAF XF 480',
                'location', 'Tanger',
                'date', '2024-01-15',
                'client', 'Transport Express'
            ),
            jsonb_build_object(
                'image', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
                'truck', 'Scania R450',
                'location', 'Kénitra',
                'date', '2024-01-10',
                'client', 'Logistique Pro'
            ),
            jsonb_build_object(
                'image', 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop',
                'truck', 'Mercedes Actros',
                'location', 'Nador',
                'date', '2024-01-05',
                'client', 'Freight Solutions'
            ),
            jsonb_build_object(
                'image', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop',
                'truck', 'Volvo FH16',
                'location', 'Casablanca',
                'date', '2024-01-01',
                'client', 'Global Transport'
            )
        )
    )
)
ON CONFLICT (page_name, section_name, locale) 
DO UPDATE SET
    content = EXCLUDED.content,
    order_index = EXCLUDED.order_index,
    is_active = EXCLUDED.is_active,
    updated_at = NOW();

-- ============================================
-- 5. TESTIMONIALS SECTION
-- ============================================
INSERT INTO page_content (
    page_name,
    section_name,
    order_index,
    locale,
    is_active,
    content
) VALUES (
    'home',
    'testimonials',
    5,
    'fr',
    true,
    jsonb_build_object(
        'title', 'Ce Que Disent Nos Clients',
        'subtitle', 'TÉMOIGNAGES',
        'testimonials', jsonb_build_array(
            jsonb_build_object(
                'quote', 'Excellent service et véhicules de qualité. Je recommande vivement Second Lease pour tous vos besoins en transport.',
                'author', 'Ahmed Bennani',
                'position', 'Directeur',
                'company', 'Transport Express',
                'rating', 5,
                'image', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop'
            ),
            jsonb_build_object(
                'quote', 'Une équipe professionnelle et des camions en excellent état. Le processus d''achat était simple et transparent.',
                'author', 'Fatima Alaoui',
                'position', 'Gérante',
                'company', 'Logistique Pro',
                'rating', 5,
                'image', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop'
            ),
            jsonb_build_object(
                'quote', 'Second Lease nous a aidés à développer notre flotte avec des véhicules fiables et à des prix compétitifs.',
                'author', 'Karim Idrissi',
                'position', 'Responsable Flotte',
                'company', 'Freight Solutions',
                'rating', 5,
                'image', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
            )
        )
    )
)
ON CONFLICT (page_name, section_name, locale) 
DO UPDATE SET
    content = EXCLUDED.content,
    order_index = EXCLUDED.order_index,
    is_active = EXCLUDED.is_active,
    updated_at = NOW();

-- ============================================
-- VERIFY THE UPDATES
-- ============================================
SELECT 
    id,
    page_name,
    section_name,
    order_index,
    locale,
    is_active,
    created_at,
    updated_at
FROM page_content
WHERE page_name = 'home'
ORDER BY order_index ASC;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================
DO $$
BEGIN
    RAISE NOTICE '✅ Homepage CMS sections updated successfully!';
    RAISE NOTICE '📊 Sections created/updated:';
    RAISE NOTICE '   1. hero_slider (3 slides)';
    RAISE NOTICE '   2. features (4 features)';
    RAISE NOTICE '   3. trucks_showcase';
    RAISE NOTICE '   4. deliveries (4 deliveries)';
    RAISE NOTICE '   5. testimonials (3 testimonials)';
    RAISE NOTICE '';
    RAISE NOTICE '🔄 Refresh your website to see the changes!';
END $$;
