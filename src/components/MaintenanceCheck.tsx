'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function MaintenanceCheck() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Skip check if already on maintenance page
    if (pathname?.includes('/maintenance')) {
      return;
    }

    const checkMaintenance = async () => {
      try {
        const response = await fetch('/api/maintenance-status');
        const data = await response.json();
        
        if (data.isActive) {
          router.push('/maintenance');
        }
      } catch (error) {
        console.error('Error checking maintenance status:', error);
      }
    };

    // Check immediately
    checkMaintenance();

    // Check every 30 seconds
    const interval = setInterval(checkMaintenance, 30000);

    return () => clearInterval(interval);
  }, [pathname, router]);

  return null;
}
