'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Truck {
  id: number;
  sl_reference?: string;
  title?: string;
  marque?: string;
  modele?: string;
  images?: string[];
  kilometrage?: number;
  status?: string;
}

export default function TestSearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [trucks, setTrucks] = useState<Truck[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState<string[]>([]);

  const addDebug = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setDebugInfo(prev => [...prev, `${timestamp}: ${message}`]);
  };

  useEffect(() => {
    const searchTrucks = async () => {
      if (!searchQuery || searchQuery.trim().length < 2) {
        setTrucks([]);
        addDebug('Search query too short or empty');
        return;
      }

      setIsLoading(true);
      addDebug(`Searching for: "${searchQuery}"`);

      try {
        let query = supabase
          .from('trucks')
          .select('*')
          .eq('status', 'IN_STOCK');

        const searchTerm = searchQuery.trim();
        query = query.or(`title.ilike.%${searchTerm}%,sl_reference.ilike.%${searchTerm}%,marque.ilike.%${searchTerm}%,modele.ilike.%${searchTerm}%`);

        addDebug('Executing database query...');
        const { data, error } = await query.order('created_at', { ascending: false });

        if (error) {
          addDebug(`ERROR: ${error.message}`);
          throw error;
        }

        addDebug(`Found ${data?.length || 0} trucks`);
        setTrucks(data || []);
      } catch (error) {
        addDebug(`EXCEPTION: ${error instanceof Error ? error.message : 'Unknown error'}`);
        console.error('Search error:', error);
        setTrucks([]);
      } finally {
        setIsLoading(false);
      }
    };

    searchTrucks();
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🧪 Search Test Page</h1>
          <p className="text-gray-600">This is a standalone test page to verify search functionality</p>
          <Link href="/fr" className="text-[#B20C0F] hover:underline text-sm">
            ← Back to Homepage
          </Link>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search by: Title, Reference, Brand, or Model (min 2 characters)
          </label>
          <div className="flex gap-2">
            <div className="flex-1 flex items-center px-4 py-3 border border-gray-300 rounded-lg">
              <Search className="h-5 w-5 text-gray-400 mr-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type 'DAF' or 'SL-' or any truck reference..."
                className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                autoFocus
              />
            </div>
            <button
              onClick={() => setDebugInfo([])}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Clear Debug
            </button>
          </div>
          
          {/* Live Status */}
          <div className="mt-4 flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${searchQuery.length >= 2 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              <span>Query Length: {searchQuery.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isLoading ? 'bg-yellow-500 animate-pulse' : 'bg-gray-300'}`}></div>
              <span>{isLoading ? 'Searching...' : 'Idle'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${trucks.length > 0 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
              <span>Results: {trucks.length}</span>
            </div>
          </div>
        </div>

        {/* Debug Console */}
        <div className="bg-gray-900 text-green-400 rounded-2xl p-6 mb-6 font-mono text-sm max-h-64 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold">🐛 Debug Console</h2>
            <span className="text-gray-500 text-xs">{debugInfo.length} logs</span>
          </div>
          {debugInfo.length === 0 ? (
            <p className="text-gray-500">No debug logs yet. Start typing to see activity...</p>
          ) : (
            <div className="space-y-1">
              {debugInfo.map((log, index) => (
                <div key={index} className="text-xs">→ {log}</div>
              ))}
            </div>
          )}
        </div>

        {/* Results */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Search Results {trucks.length > 0 && `(${trucks.length})`}
          </h2>

          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B20C0F]"></div>
            </div>
          )}

          {!isLoading && searchQuery.length < 2 && (
            <div className="text-center py-12 text-gray-500">
              <Search className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <p>Type at least 2 characters to start searching</p>
            </div>
          )}

          {!isLoading && searchQuery.length >= 2 && trucks.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-semibold mb-2">No trucks found</p>
              <p className="text-sm">Try searching for: "DAF", "XF", "SL-", or any reference number</p>
            </div>
          )}

          {!isLoading && trucks.length > 0 && (
            <div className="space-y-4">
              {trucks.map((truck) => {
                const title = truck.title || `${truck.marque} ${truck.modele}`;
                const reference = truck.sl_reference || `SI-${truck.id}`;
                const imageUrl = truck.images && truck.images.length > 0 && typeof truck.images[0] === 'string' && truck.images[0].trim() !== '' 
                  ? truck.images[0] 
                  : null;

                return (
                  <div key={truck.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                    {/* Image */}
                    <div className="w-32 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      {imageUrl ? (
                        <img 
                          src={imageUrl} 
                          alt={title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">{title}</h3>
                      <p className="text-sm text-[#B20C0F] font-medium">{reference}</p>
                      {truck.marque && <p className="text-sm text-gray-600">Brand: {truck.marque}</p>}
                    </div>

                    {/* Stats */}
                    {truck.kilometrage && (
                      <div className="hidden md:block text-center">
                        <div className="text-sm text-gray-600">Kilometrage</div>
                        <div className="text-lg font-semibold text-gray-900">{truck.kilometrage.toLocaleString()} km</div>
                      </div>
                    )}

                    {/* Link */}
                    <Link
                      href={`/fr/trucks/${truck.sl_reference || truck.id}`}
                      className="px-6 py-2 text-sm font-semibold text-[#B20C0F] border border-[#B20C0F] hover:bg-[#B20C0F] hover:text-white rounded-full transition-colors whitespace-nowrap"
                    >
                      View Details
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-blue-900 mb-3">📋 Test Instructions</h3>
          <ol className="space-y-2 text-sm text-blue-800">
            <li><strong>1.</strong> Type "DAF" in the search box above</li>
            <li><strong>2.</strong> Watch the debug console for activity</li>
            <li><strong>3.</strong> Results should appear below in real-time</li>
            <li><strong>4.</strong> Try other searches: "XF", "SL-", "480", etc.</li>
            <li><strong>5.</strong> If this works, the main page search should work too after clearing cache</li>
          </ol>
          
          <div className="mt-4 pt-4 border-t border-blue-200">
            <p className="text-sm text-blue-700">
              <strong>Sample searches to try:</strong>
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {['DAF', 'XF', 'SL-', '480', 'Super', 'Space'].map(term => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
