import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // Fetch all IN_STOCK published trucks to see their cabin values
    const { data, error } = await supabase
      .from('trucks')
      .select('id, sl_reference, cabin, status, published_at')
      .eq('status', 'IN_STOCK')
      .not('published_at', 'is', null)
      .limit(50);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Get unique cabin values
    const uniqueCabins = Array.from(new Set(data?.map(t => t.cabin).filter(Boolean)));
    
    // Filter for Space Cab trucks (case-insensitive)
    const spaceCabTrucks = data?.filter(t => 
      t.cabin && t.cabin.toLowerCase().includes('space cab') && !t.cabin.toLowerCase().includes('super')
    );

    return NextResponse.json({
      totalPublishedTrucks: data?.length || 0,
      uniqueCabinValues: uniqueCabins,
      spaceCabTrucksFound: spaceCabTrucks?.length || 0,
      spaceCabTrucks: spaceCabTrucks?.map(t => ({
        id: t.id,
        reference: t.sl_reference,
        cabin: t.cabin,
        cabinLength: t.cabin?.length,
        // cabinBytes: t.cabin ? Array.from(t.cabin).map(c => c.charCodeAt(0)) : []
	cabinBytes: typeof t.cabin === "string"
  	 ? Array.from(t.cabin).map((c) => c.charCodeAt(0))
 	 : []
      }))
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cabin data' }, { status: 500 });
  }
}
