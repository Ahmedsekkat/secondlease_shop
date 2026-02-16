// Meta Pixel tracking utilities
// Centralized Meta Pixel event tracking

declare global {
  interface Window {
    fbq: any;
  }
}

export const trackPageView = () => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'PageView');
    console.log('✅ Meta Pixel: PageView tracked');
  }
};

export const trackViewContent = (contentName: string, contentCategory: string, value?: number) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'ViewContent', {
      content_name: contentName,
      content_category: contentCategory,
      value: value || 0,
      currency: 'MAD'
    });
    console.log('✅ Meta Pixel: ViewContent tracked -', contentName);
  }
};

export const trackLead = (contentName: string, value?: number) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Lead', {
      content_name: contentName,
      content_category: 'Lead Generation',
      value: value || 0,
      currency: 'MAD'
    });
    console.log('✅ Meta Pixel: Lead tracked -', contentName);
  }
};

export const trackContact = (contentName: string) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Contact', {
      content_name: contentName,
      content_category: 'Customer Inquiry'
    });
    console.log('✅ Meta Pixel: Contact tracked -', contentName);
  }
};

export const trackSubmitApplication = (contentName: string, value?: number) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'SubmitApplication', {
      content_name: contentName,
      value: value || 0,
      currency: 'MAD'
    });
    console.log('✅ Meta Pixel: SubmitApplication tracked -', contentName);
  }
};

export const trackSearch = (searchString: string) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Search', {
      search_string: searchString,
      content_category: 'Truck Search'
    });
    console.log('✅ Meta Pixel: Search tracked -', searchString);
  }
};

export const trackCustomEvent = (eventName: string, params?: any) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', eventName, params);
    console.log('✅ Meta Pixel: Custom event tracked -', eventName);
  }
};

// Check if Meta Pixel is loaded
export const isMetaPixelLoaded = (): boolean => {
  return typeof window !== 'undefined' && typeof window.fbq !== 'undefined';
};
