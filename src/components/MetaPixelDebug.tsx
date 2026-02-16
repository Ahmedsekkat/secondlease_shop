'use client';

import { useEffect, useState } from 'react';

export default function MetaPixelDebug() {
  const [pixelLoaded, setPixelLoaded] = useState(false);
  const [pixelId, setPixelId] = useState('');

  useEffect(() => {
    // Check if Meta Pixel is loaded
    const checkPixel = () => {
      if (typeof window !== 'undefined' && (window as any).fbq) {
        setPixelLoaded(true);
        // Try to get pixel ID from the queue
        const fbq = (window as any).fbq;
        if (fbq && fbq.getState) {
          const state = fbq.getState();
          if (state && state.pixels && state.pixels.length > 0) {
            setPixelId(state.pixels[0].id);
          }
        }
      }
    };

    // Check immediately
    checkPixel();

    // Check again after a delay to ensure script has loaded
    const timer = setTimeout(checkPixel, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Only show in development
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black/90 text-white p-4 rounded-lg shadow-lg z-50 max-w-xs">
      <div className="text-xs font-mono">
        <div className="font-bold mb-2">Meta Pixel Debug</div>
        <div className="space-y-1">
          <div>
            Status: {pixelLoaded ? (
              <span className="text-green-400">✓ Loaded</span>
            ) : (
              <span className="text-red-400">✗ Not Loaded</span>
            )}
          </div>
          {pixelId && (
            <div>
              ID: <span className="text-blue-400">{pixelId}</span>
            </div>
          )}
          <div className="text-gray-400 mt-2">
            Check console for tracking events
          </div>
        </div>
      </div>
    </div>
  );
}
