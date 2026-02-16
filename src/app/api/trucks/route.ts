import { NextResponse } from 'next/server';
import { getPublishedTrucks } from '@/lib/api';

export async function GET() {
  try {
    const trucks = await getPublishedTrucks();
    return NextResponse.json(trucks);
  } catch (error) {
    console.error('Error fetching trucks:', error);
    return NextResponse.json({ error: 'Failed to fetch trucks' }, { status: 500 });
  }
}
