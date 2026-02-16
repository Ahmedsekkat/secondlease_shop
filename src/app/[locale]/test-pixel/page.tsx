'use client';

import { useState } from 'react';
import { trackViewContent, trackLead, trackContact, isMetaPixelLoaded } from '@/lib/metaPixel';

export default function TestPixelPage() {
  const [pixelStatus, setPixelStatus] = useState<boolean | null>(null);
  const [events, setEvents] = useState<string[]>([]);

  const checkPixel = () => {
    const loaded = isMetaPixelLoaded();
    setPixelStatus(loaded);
    addEvent(loaded ? '✅ Meta Pixel is LOADED' : '❌ Meta Pixel is NOT loaded');
  };

  const addEvent = (event: string) => {
    setEvents(prev => [...prev, `${new Date().toLocaleTimeString()}: ${event}`]);
  };

  const testPageView = () => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'PageView');
      addEvent('📊 PageView event sent');
    } else {
      addEvent('❌ Cannot send PageView - Pixel not loaded');
    }
  };

  const testViewContent = () => {
    trackViewContent('Test Truck - DAF XF 480', 'Truck Detail', 25000);
    addEvent('📊 ViewContent event sent');
  };

  const testLead = () => {
    trackLead('Test Lead - Contact Form', 0);
    addEvent('📊 Lead event sent');
  };

  const testContact = () => {
    trackContact('Test Contact - Phone Call');
    addEvent('📊 Contact event sent');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Meta Pixel Testing Dashboard</h1>
        
        {/* Status Check */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Pixel Status</h2>
          <button
            onClick={checkPixel}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Check Pixel Status
          </button>
          {pixelStatus !== null && (
            <div className={`mt-4 p-4 rounded ${pixelStatus ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {pixelStatus ? '✅ Meta Pixel is LOADED and ready' : '❌ Meta Pixel is NOT loaded'}
            </div>
          )}
        </div>

        {/* Test Events */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Events</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={testPageView}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
            >
              Test PageView
            </button>
            <button
              onClick={testViewContent}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Test ViewContent
            </button>
            <button
              onClick={testLead}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Test Lead (PROSPECT)
            </button>
            <button
              onClick={testContact}
              className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
            >
              Test Contact
            </button>
          </div>
        </div>

        {/* Event Log */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Event Log</h2>
          <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm max-h-96 overflow-y-auto">
            {events.length === 0 ? (
              <div className="text-gray-500">No events yet. Click buttons above to test.</div>
            ) : (
              events.map((event, i) => (
                <div key={i} className="mb-1">{event}</div>
              ))
            )}
          </div>
          {events.length > 0 && (
            <button
              onClick={() => setEvents([])}
              className="mt-4 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Clear Log
            </button>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-900">How to Verify</h2>
          <ol className="list-decimal list-inside space-y-2 text-blue-800">
            <li>Install <strong>Facebook Pixel Helper</strong> Chrome extension</li>
            <li>Click "Check Pixel Status" to verify Meta Pixel is loaded</li>
            <li>Click each test button and watch the Event Log</li>
            <li>Open browser console (F12) to see detailed logs</li>
            <li>Check Facebook Pixel Helper icon - should show events firing</li>
            <li>Go to Facebook Events Manager to see events in real-time</li>
          </ol>
        </div>

        {/* Pixel Info */}
        <div className="bg-gray-100 rounded-lg p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4">Pixel Information</h2>
          <div className="space-y-2 text-sm">
            <div><strong>Pixel ID:</strong> {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || 'Not configured'}</div>
            <div><strong>Environment:</strong> {process.env.NODE_ENV}</div>
            <div><strong>Events Tracked:</strong></div>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>PageView - Every page load</li>
              <li>ViewContent - Truck detail pages</li>
              <li>Lead - Form submissions (PROSPECTS)</li>
              <li>Contact - Contact inquiries</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
