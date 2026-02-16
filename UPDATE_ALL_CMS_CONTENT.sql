-- ============================================
-- UPDATE ALL CMS CONTENT TO MATCH MODERN WEBSITE
-- Complete update for all pages: Home, Services, About, Contact
-- ============================================

-- Clear all existing content first
DELETE FROM page_content;

-- ============================================
-- HOMEPAGE SECTIONS
-- ============================================

-- 1. Hero Slider
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'home', 'hero_slider', 'slider', 1, true,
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
);

-- 2. Features
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'home', 'features', 'features', 2, true,
    jsonb_build_object(
        'title', 'Pourquoi Choisir Second Lease',
        'subtitle', 'NOTRE EXPERTISE',
        'features', jsonb_build_array(
            jsonb_build_object('icon', 'Shield', 'title', 'Garantie Incluse', 'description', 'Tous nos véhicules sont garantis jusqu''à 1 an'),
            jsonb_build_object('icon', 'Truck', 'title', 'Large Sélection', 'description', 'Plus de 500 camions disponibles en stock'),
            jsonb_build_object('icon', 'CheckCircle', 'title', 'Inspection Complète', 'description', 'Chaque véhicule est inspecté par nos experts'),
            jsonb_build_object('icon', 'CreditCard', 'title', 'Financement Flexible', 'description', 'Solutions de financement adaptées à vos besoins')
        )
    )
);

-- 3. Trucks Showcase
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'home', 'trucks_showcase', 'showcase', 3, true,
    jsonb_build_object('title', 'Nos Camions Disponibles', 'subtitle', 'Découvrez notre sélection de véhicules professionnels', 'limit', 4)
);

-- 4. Deliveries
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'home', 'deliveries', 'gallery', 4, true,
    jsonb_build_object(
        'title', 'Livraisons Récentes',
        'subtitle', 'NOS DERNIÈRES LIVRAISONS',
        'description', 'Découvrez nos dernières livraisons à travers le Maroc',
        'deliveries', jsonb_build_array(
            jsonb_build_object('image', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop', 'truck', 'DAF XF 480', 'location', 'Tanger', 'date', '2024-01-15', 'client', 'Transport Express'),
            jsonb_build_object('image', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop', 'truck', 'Scania R450', 'location', 'Kénitra', 'date', '2024-01-10', 'client', 'Logistique Pro'),
            jsonb_build_object('image', 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop', 'truck', 'Mercedes Actros', 'location', 'Nador', 'date', '2024-01-05', 'client', 'Freight Solutions'),
            jsonb_build_object('image', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop', 'truck', 'Volvo FH16', 'location', 'Casablanca', 'date', '2024-01-01', 'client', 'Global Transport')
        )
    )
);

-- 5. Testimonials
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'home', 'testimonials', 'testimonials', 5, true,
    jsonb_build_object(
        'title', 'Ce Que Disent Nos Clients',
        'subtitle', 'TÉMOIGNAGES',
        'testimonials', jsonb_build_array(
            jsonb_build_object('quote', 'Excellent service et véhicules de qualité. Je recommande vivement Second Lease pour tous vos besoins en transport.', 'author', 'Ahmed Bennani', 'position', 'Directeur', 'company', 'Transport Express', 'rating', 5, 'image', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop'),
            jsonb_build_object('quote', 'Une équipe professionnelle et des camions en excellent état. Le processus d''achat était simple et transparent.', 'author', 'Fatima Alaoui', 'position', 'Gérante', 'company', 'Logistique Pro', 'rating', 5, 'image', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop'),
            jsonb_build_object('quote', 'Second Lease nous a aidés à développer notre flotte avec des véhicules fiables et à des prix compétitifs.', 'author', 'Karim Idrissi', 'position', 'Responsable Flotte', 'company', 'Freight Solutions', 'rating', 5, 'image', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop')
        )
    )
);

-- 6. Blog
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'home', 'blog', 'blog', 6, true,
    jsonb_build_object('title', 'Actualités & Conseils', 'subtitle', 'NOTRE BLOG', 'description', 'Restez informé des dernières actualités du secteur', 'limit', 5)
);

-- ============================================
-- SERVICES PAGE SECTIONS
-- ============================================

-- 1. Services Grid
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'services', 'services_grid', 'grid', 1, true,
    jsonb_build_object(
        'title', 'LES SERVICES QUE NOUS PROPOSONS',
        'subtitle', 'NOS SERVICES',
        'services', jsonb_build_array(
            jsonb_build_object('icon', 'Truck', 'title', 'Vente de Camions', 'description', 'Large sélection de camions d''occasion premium inspectés et certifiés'),
            jsonb_build_object('icon', 'Shield', 'title', 'Garantie Étendue', 'description', 'Tous nos véhicules bénéficient d''une garantie jusqu''à 1 an'),
            jsonb_build_object('icon', 'Settings', 'title', 'Maintenance', 'description', 'Service après-vente et maintenance par nos techniciens qualifiés'),
            jsonb_build_object('icon', 'CreditCard', 'title', 'Financement', 'description', 'Solutions de financement flexibles adaptées à vos besoins')
        )
    )
);

-- 2. Why Choose Us
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'services', 'why_choose_us', 'cards', 2, true,
    jsonb_build_object(
        'title', 'Pourquoi Nous Choisir',
        'subtitle', 'NOTRE ENGAGEMENT',
        'backgroundColor', '#1a1a1a',
        'cards', jsonb_build_array(
            jsonb_build_object('title', 'Expertise', 'description', 'Plus de 10 ans d''expérience dans le secteur du camion d''occasion'),
            jsonb_build_object('title', 'Qualité', 'description', 'Chaque véhicule est rigoureusement inspecté et certifié'),
            jsonb_build_object('title', 'Service', 'description', 'Accompagnement personnalisé tout au long de votre achat')
        )
    )
);

-- 3. Partners
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'services', 'partners', 'logos', 3, true,
    jsonb_build_object(
        'title', 'NOS PARTENAIRES',
        'partners', jsonb_build_array(
            jsonb_build_object('name', 'DAF', 'logo', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/DAF_logo.svg/200px-DAF_logo.svg.png'),
            jsonb_build_object('name', 'Scania', 'logo', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Scania_logo.svg/200px-Scania_logo.svg.png'),
            jsonb_build_object('name', 'Mercedes', 'logo', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/200px-Mercedes-Logo.svg.png'),
            jsonb_build_object('name', 'Volvo', 'logo', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Volvo_logo.svg/200px-Volvo_logo.svg.png')
        )
    )
);

-- ============================================
-- ABOUT PAGE SECTIONS
-- ============================================

-- 1. Vision Section
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'about', 'vision_section', 'text_image', 1, true,
    jsonb_build_object(
        'title', 'Notre Vision',
        'subtitle', 'QUI SOMMES-NOUS',
        'description', 'Second Lease est le leader du camion d''occasion premium au Maroc. Depuis plus de 10 ans, nous accompagnons les professionnels du transport dans le développement de leur activité.\n\nNotre mission est de fournir des véhicules de qualité supérieure, inspectés et certifiés, à des prix compétitifs. Nous croyons en la transparence, l''excellence du service et la satisfaction client.',
        'image', 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&h=600&fit=crop'
    )
);

-- 2. Founder Message
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'about', 'founder_message', 'profile', 2, true,
    jsonb_build_object(
        'heading', 'Un Engagement Envers l''Excellence',
        'founderName', 'Ahmed Sekkat',
        'founderTitle', 'Fondateur & CEO',
        'founderImage', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop',
        'description', 'Depuis la création de Second Lease, notre objectif a toujours été de révolutionner le marché du camion d''occasion au Maroc.\n\nNous avons bâti notre réputation sur la qualité de nos véhicules, la transparence de nos transactions et l''excellence de notre service client. Chaque camion que nous vendons est une promesse de fiabilité et de performance.\n\nNotre équipe d''experts travaille sans relâche pour vous offrir les meilleures solutions de transport adaptées à vos besoins spécifiques.'
    )
);

-- 3. Locations
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'about', 'locations', 'map', 3, true,
    jsonb_build_object(
        'title', 'Nos Emplacements Stratégiques',
        'subtitle', 'TROUVEZ-NOUS',
        'locations', jsonb_build_array(
            jsonb_build_object('name', 'Tanger', 'address', 'Zone Industrielle, Route de Tétouan', 'phone', '+212 539 123 456', 'image', 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=800&h=600&fit=crop'),
            jsonb_build_object('name', 'Kénitra', 'address', 'Zone Industrielle, Avenue Hassan II', 'phone', '+212 537 123 456', 'image', 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop'),
            jsonb_build_object('name', 'Nador', 'address', 'Zone Industrielle, Boulevard Mohammed V', 'phone', '+212 536 123 456', 'image', 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop')
        )
    )
);

-- 4. Values
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'about', 'values', 'cards', 4, true,
    jsonb_build_object(
        'title', 'Nos Valeurs',
        'subtitle', 'CE QUI NOUS GUIDE',
        'cards', jsonb_build_array(
            jsonb_build_object('icon', 'CheckCircle', 'title', 'Qualité', 'description', 'Chaque camion est rigoureusement inspecté et certifié'),
            jsonb_build_object('icon', 'Heart', 'title', 'Passion', 'description', 'Une équipe passionnée par le transport et l''automobile'),
            jsonb_build_object('icon', 'Shield', 'title', 'Intégrité', 'description', 'Transparence totale et honnêteté dans nos relations'),
            jsonb_build_object('icon', 'Zap', 'title', 'Réactivité', 'description', 'Service rapide et efficace pour vos besoins urgents')
        )
    )
);

-- ============================================
-- CONTACT PAGE SECTIONS
-- ============================================

-- 1. Contact Info
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'contact', 'contact_info', 'contact', 1, true,
    jsonb_build_object(
        'phone', '+212 539 401 655',
        'email', 'contact@secondlease.ma',
        'locations', jsonb_build_array(
            jsonb_build_object('name', 'Tanger', 'address', 'Zone Industrielle, Route de Tétouan'),
            jsonb_build_object('name', 'Kénitra', 'address', 'Zone Industrielle, Avenue Hassan II'),
            jsonb_build_object('name', 'Nador', 'address', 'Zone Industrielle, Boulevard Mohammed V')
        )
    )
);

-- 2. Social Media
INSERT INTO page_content (page_name, section_name, content_type, order_index, is_active, content) VALUES (
    'contact', 'social_media', 'social', 2, true,
    jsonb_build_object(
        'title', 'Suivez-nous sur les Réseaux Sociaux',
        'socials', jsonb_build_array(
            jsonb_build_object('name', 'Facebook', 'icon', 'Facebook', 'link', 'https://facebook.com/secondlease'),
            jsonb_build_object('name', 'Instagram', 'icon', 'Instagram', 'link', 'https://instagram.com/secondlease'),
            jsonb_build_object('name', 'LinkedIn', 'icon', 'Linkedin', 'link', 'https://linkedin.com/company/secondlease'),
            jsonb_build_object('name', 'YouTube', 'icon', 'Youtube', 'link', 'https://youtube.com/@secondlease')
        )
    )
);

-- ============================================
-- VERIFY ALL UPDATES
-- ============================================
SELECT 
    page_name,
    section_name,
    content_type,
    order_index,
    is_active,
    created_at
FROM page_content
ORDER BY page_name, order_index;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================
DO $$
BEGIN
    RAISE NOTICE '✅ ALL CMS CONTENT UPDATED SUCCESSFULLY!';
    RAISE NOTICE '';
    RAISE NOTICE '📊 Homepage: 6 sections';
    RAISE NOTICE '   - hero_slider, features, trucks_showcase, deliveries, testimonials, blog';
    RAISE NOTICE '';
    RAISE NOTICE '📊 Services: 3 sections';
    RAISE NOTICE '   - services_grid, why_choose_us, partners';
    RAISE NOTICE '';
    RAISE NOTICE '📊 About: 4 sections';
    RAISE NOTICE '   - vision_section, founder_message, locations, values';
    RAISE NOTICE '';
    RAISE NOTICE '📊 Contact: 2 sections';
    RAISE NOTICE '   - contact_info, social_media';
    RAISE NOTICE '';
    RAISE NOTICE '🔄 Refresh your website at http://localhost:3000';
END $$;
