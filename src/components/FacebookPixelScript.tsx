'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface FacebookPixelScriptProps {
  pixelId: string;
}

export default function FacebookPixelScript({ pixelId }: FacebookPixelScriptProps) {
  const pathname = usePathname();

  // Initialize Meta Pixel once on mount (browser only)
  useEffect(() => {
    if (!pixelId || typeof window === 'undefined') {
      return;
    }

    // Prevent duplicate initialization
    if ((window as any).fbq) {
      console.log('📊 Meta Pixel already initialized');
      return;
    }

    // Load Meta Pixel script
    (function(f: any, b: any, e: string, v: string, n: any, t: any, s: any) {
      n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js', null, null, null);

    // Initialize pixel with ID
    (window as any).fbq('init', pixelId);
    console.log('📊 Meta Pixel initialized - ID:', pixelId);
  }, [pixelId]);

  // Track PageView on every route change (browser only)
  useEffect(() => {
    if (typeof window === 'undefined' || !pathname) {
      return;
    }

    // Wait for fbq to be available
    const trackPageView = () => {
      if ((window as any).fbq) {
        (window as any).fbq('track', 'PageView');
        console.log('📊 PageView tracked - Route:', pathname);
      } else {
        // Retry if fbq not ready yet
        setTimeout(trackPageView, 100);
      }
    };

    trackPageView();
  }, [pathname]);

  if (!pixelId) {
    return null;
  }

  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{ display: 'none' }}
        src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        alt=""
      />
    </noscript>
  );
}
