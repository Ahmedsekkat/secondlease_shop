import { NextResponse } from 'next/server';

export async function GET() {
  const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL;
  
  // Test fetching SEO data
  let seoData = null;
  let error = null;
  
  try {
    const response = await fetch(
      `${portalUrl || 'http://localhost:3000'}/api/seo?slug=/`,
      { cache: 'no-store' }
    );
    
    if (response.ok) {
      seoData = await response.json();
    } else {
      error = `HTTP ${response.status}: ${response.statusText}`;
    }
  } catch (e: any) {
    error = e.message;
  }
  
  return NextResponse.json({
    portalUrl: portalUrl || 'NOT SET',
    isSet: !!portalUrl,
    seoData,
    error,
    timestamp: new Date().toISOString(),
  });
}
