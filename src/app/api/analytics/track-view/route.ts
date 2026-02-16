import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { truck_id, truck_reference, truck_brand, truck_model } = body;

    // Get user IP and user agent
    const userIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // Insert truck view
    const { error } = await supabase
      .from('truck_views')
      .insert([{
        truck_id,
        truck_reference,
        truck_brand,
        truck_model,
        user_ip: userIp,
        user_agent: userAgent,
      }]);

    if (error) {
      console.error('Error tracking view:', error);
      return NextResponse.json({ error: 'Failed to track view' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error in track-view API:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
