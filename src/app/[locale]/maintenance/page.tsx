'use client';

import { useEffect, useState } from 'react';
import { getMaintenanceStatus } from '@/lib/api/maintenance';

export default function MaintenancePage() {
  const [message, setMessage] = useState('Site en maintenance. Nous serons de retour bientôt.');

  useEffect(() => {
    loadMessage();
  }, []);

  const loadMessage = async () => {
    const status = await getMaintenanceStatus();
    if (status?.message) {
      setMessage(status.message);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Logo */}
        <div className="text-center mb-12">
          <img 
            src="/logo.png" 
            alt="Second Lease" 
            className="h-20 mx-auto"
          />
        </div>

        {/* Main Content */}
        <div className="text-center">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Maintenance en Cours
          </h1>

          {/* Message */}
          <p className="text-xl text-gray-600 leading-relaxed">
            {message}
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500 text-sm">
          © {new Date().getFullYear()} Second Lease. Tous droits réservés.
        </div>
      </div>
    </div>
  );
}
