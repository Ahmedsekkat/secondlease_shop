'use client';

import { useState, useEffect } from 'react';
import { getPublishedTrucks } from '@/lib/api';

export default function SearchDebug() {
  const [trucks, setTrucks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('🧪 SearchDebug: Fetching trucks...');
        const data = await getPublishedTrucks();
        console.log('🧪 SearchDebug: Received trucks:', data.length);
        setTrucks(data);
      } catch (err) {
        console.error('🧪 SearchDebug: Error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="fixed bottom-4 right-4 bg-white border-2 border-red-500 rounded-lg p-4 shadow-xl max-w-md z-[9999]">
      <h3 className="font-bold text-lg mb-2">🔍 Search Debug</h3>
      
      {loading && <p>Loading trucks...</p>}
      
      {error && (
        <div className="text-red-600">
          <p className="font-semibold">Error:</p>
          <p className="text-sm">{error}</p>
        </div>
      )}
      
      {!loading && !error && (
        <div>
          <p className="font-semibold mb-2">
            Total Published Trucks: {trucks.length}
          </p>
          
          {trucks.length === 0 ? (
            <div className="bg-yellow-100 border border-yellow-400 rounded p-2 text-sm">
              <p className="font-semibold">⚠️ No published trucks found!</p>
              <p className="mt-1">Make sure trucks have published_at date set in database.</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              <p className="text-sm font-semibold">Sample trucks:</p>
              {trucks.slice(0, 3).map((truck) => (
                <div key={truck.id} className="bg-gray-100 rounded p-2 text-xs">
                  <p><strong>Ref:</strong> {truck.sl_reference || 'N/A'}</p>
                  <p><strong>Title:</strong> {truck.title || 'N/A'}</p>
                  <p><strong>Brand:</strong> {truck.marque || 'N/A'}</p>
                  <p><strong>Model:</strong> {truck.modele || 'N/A'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
