import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('maintenance_mode')
      .select('is_active')
      .eq('id', 1)
      .single();

    if (error) {
      console.error('Error fetching maintenance status:', error);
      return NextResponse.json({ isActive: false });
    }

    return NextResponse.json({ isActive: data?.is_active || false });
  } catch (error) {
    console.error('Error in maintenance status check:', error);
    return NextResponse.json({ isActive: false });
  }
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;
