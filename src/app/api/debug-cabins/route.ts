import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // Fetch all trucks with their cabin values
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

    return NextResponse.json({
      totalTrucks: data?.length || 0,
      uniqueCabinValues: uniqueCabins,
      trucks: data?.map(t => ({
        id: t.id,
        reference: t.sl_reference,
        cabin: t.cabin,
        status: t.status,
        published: !!t.published_at
      }))
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cabin data' }, { status: 500 });
  }
}
