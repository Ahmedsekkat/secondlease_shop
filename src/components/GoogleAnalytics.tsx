'use client';

import Script from 'next/script';

export default function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  if (!measurementId) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}

// Helper function to track custom events
export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, eventParams);
  }
};

// Track truck views
export const trackTruckView = async (truckReference: string, truckBrand: string, truckModel: string, truckId?: number) => {
  // Track in Google Analytics
  trackEvent('view_truck', {
    truck_reference: truckReference,
    truck_brand: truckBrand,
    truck_model: truckModel,
  });

  // Track in our database for dashboard
  try {
    await fetch('/api/analytics/track-view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        truck_id: truckId,
        truck_reference: truckReference,
        truck_brand: truckBrand,
        truck_model: truckModel,
      }),
    });
  } catch (error) {
    console.error('Failed to track view:', error);
  }
};

// Track quote requests
export const trackQuoteRequest = (truckReference?: string) => {
  trackEvent('quote_request', {
    truck_reference: truckReference || 'general',
  });
};

// Track phone clicks
export const trackPhoneClick = () => {
  trackEvent('phone_click', {
    action: 'call',
  });
};
