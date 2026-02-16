// Enhanced Google Analytics tracking utilities
// Centralized analytics functions for the website

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

/**
 * Send a custom event to Google Analytics
 */
export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventParams);
    console.log('[Analytics] Event tracked:', eventName, eventParams);
  }
};

/**
 * Track page views (automatically handled by Next.js, but useful for SPAs)
 */
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
      page_path: url,
    });
    console.log('[Analytics] Page view:', url);
  }
};

// ==========================================
// TRUCK-SPECIFIC TRACKING
// ==========================================

/**
 * Track when a user views a truck detail page
 */
export const trackTruckView = (params: {
  truck_id?: number;
  truck_reference: string;
  truck_brand: string;
  truck_model: string;
  truck_price?: number;
}) => {
  trackEvent('view_truck', {
    truck_id: params.truck_id,
    truck_reference: params.truck_reference,
    truck_brand: params.truck_brand,
    truck_model: params.truck_model,
    truck_price: params.truck_price,
    currency: 'MAD',
  });
};

/**
 * Track when a user clicks on a truck card
 */
export const trackTruckClick = (params: {
  truck_reference: string;
  truck_brand: string;
  position: number; // Position in the list
  list_name?: string; // e.g., "homepage_featured", "search_results"
}) => {
  trackEvent('select_truck', {
    truck_reference: params.truck_reference,
    truck_brand: params.truck_brand,
    position: params.position,
    list_name: params.list_name || 'truck_listing',
  });
};

/**
 * Track when a user filters trucks
 */
export const trackTruckFilter = (filters: {
  brand?: string;
  model?: string;
  price_min?: number;
  price_max?: number;
  year_min?: number;
  year_max?: number;
}) => {
  trackEvent('filter_trucks', filters);
};

/**
 * Track when a user searches for trucks
 */
export const trackTruckSearch = (searchTerm: string, resultsCount: number) => {
  trackEvent('search_trucks', {
    search_term: searchTerm,
    results_count: resultsCount,
  });
};

// ==========================================
// LEAD GENERATION TRACKING
// ==========================================

/**
 * Track when a user submits a quote/inquiry form
 */
export const trackQuoteRequest = (params: {
  truck_reference?: string;
  form_type: 'truck_inquiry' | 'general_contact' | 'quote_request';
  truck_brand?: string;
}) => {
  trackEvent('generate_lead', {
    truck_reference: params.truck_reference || 'general',
    form_type: params.form_type,
    truck_brand: params.truck_brand,
  });
};

/**
 * Track when a user starts filling a form
 */
export const trackFormStart = (formName: string) => {
  trackEvent('form_start', {
    form_name: formName,
  });
};

/**
 * Track when a user abandons a form
 */
export const trackFormAbandon = (formName: string, fieldsFilled: number) => {
  trackEvent('form_abandon', {
    form_name: formName,
    fields_filled: fieldsFilled,
  });
};

// ==========================================
// ENGAGEMENT TRACKING
// ==========================================

/**
 * Track phone number clicks
 */
export const trackPhoneClick = (location: string = 'header') => {
  trackEvent('phone_click', {
    action: 'call',
    location: location, // e.g., "header", "contact_page", "truck_detail"
  });
};

/**
 * Track WhatsApp clicks
 */
export const trackWhatsAppClick = (location: string = 'contact') => {
  trackEvent('whatsapp_click', {
    action: 'message',
    location: location,
  });
};

/**
 * Track email clicks
 */
export const trackEmailClick = (location: string = 'contact') => {
  trackEvent('email_click', {
    action: 'email',
    location: location,
  });
};

/**
 * Track social media clicks
 */
export const trackSocialClick = (platform: string, location: string = 'footer') => {
  trackEvent('social_click', {
    platform: platform, // facebook, instagram, linkedin, etc.
    location: location,
  });
};

/**
 * Track when a user shares content
 */
export const trackShare = (contentType: string, method: string) => {
  trackEvent('share', {
    content_type: contentType, // truck, blog_post, page
    method: method, // facebook, whatsapp, email, copy_link
  });
};

// ==========================================
// NAVIGATION TRACKING
// ==========================================

/**
 * Track language changes
 */
export const trackLanguageChange = (fromLang: string, toLang: string) => {
  trackEvent('language_change', {
    from_language: fromLang,
    to_language: toLang,
  });
};

/**
 * Track menu interactions
 */
export const trackMenuClick = (menuItem: string, menuLocation: string = 'header') => {
  trackEvent('menu_click', {
    menu_item: menuItem,
    menu_location: menuLocation,
  });
};

/**
 * Track CTA button clicks
 */
export const trackCTAClick = (ctaName: string, ctaLocation: string) => {
  trackEvent('cta_click', {
    cta_name: ctaName,
    cta_location: ctaLocation,
  });
};

// ==========================================
// CONTENT ENGAGEMENT
// ==========================================

/**
 * Track image gallery interactions
 */
export const trackImageGallery = (action: 'open' | 'next' | 'previous' | 'close', imageIndex?: number) => {
  trackEvent('image_gallery', {
    action: action,
    image_index: imageIndex,
  });
};

/**
 * Track video plays
 */
export const trackVideoPlay = (videoTitle: string, videoUrl: string) => {
  trackEvent('video_play', {
    video_title: videoTitle,
    video_url: videoUrl,
  });
};

/**
 * Track blog post reads
 */
export const trackBlogRead = (postTitle: string, postId: string, readTime: number) => {
  trackEvent('blog_read', {
    post_title: postTitle,
    post_id: postId,
    read_time: readTime, // in seconds
  });
};

// ==========================================
// ERROR TRACKING
// ==========================================

/**
 * Track errors for debugging
 */
export const trackError = (errorType: string, errorMessage: string, errorLocation: string) => {
  trackEvent('error', {
    error_type: errorType,
    error_message: errorMessage,
    error_location: errorLocation,
  });
};

// ==========================================
// E-COMMERCE TRACKING (for future use)
// ==========================================

/**
 * Track when a user adds a truck to favorites/wishlist
 */
export const trackAddToWishlist = (params: {
  truck_id: number;
  truck_reference: string;
  truck_brand: string;
  truck_price?: number;
}) => {
  trackEvent('add_to_wishlist', {
    truck_id: params.truck_id,
    truck_reference: params.truck_reference,
    truck_brand: params.truck_brand,
    value: params.truck_price,
    currency: 'MAD',
  });
};

/**
 * Track when a user compares trucks
 */
export const trackCompare = (truckReferences: string[]) => {
  trackEvent('compare_trucks', {
    truck_references: truckReferences.join(','),
    truck_count: truckReferences.length,
  });
};

// ==========================================
// PERFORMANCE TRACKING
// ==========================================

/**
 * Track page load time
 */
export const trackPageLoadTime = (pageName: string, loadTime: number) => {
  trackEvent('page_load_time', {
    page_name: pageName,
    load_time: loadTime, // in milliseconds
  });
};

/**
 * Track API response time
 */
export const trackAPITime = (endpoint: string, responseTime: number, success: boolean) => {
  trackEvent('api_response_time', {
    endpoint: endpoint,
    response_time: responseTime, // in milliseconds
    success: success,
  });
};
