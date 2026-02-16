import { NextRequest, NextResponse } from 'next/server';
import { getPublishedTrucks } from '@/lib/api';

/**
 * GET /api/trucks/[reference]
 * Fetch a specific truck by its reference number
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ reference: string }> }
) {
  try {
    const { reference } = await params;

    // Fetch all trucks
    const trucks = await getPublishedTrucks();
    
    // Find the truck with matching reference
    const truck = trucks.find(
      (t: any) => t.sl_reference === reference || t.reference === reference
    );

    if (!truck) {
      return NextResponse.json(
        { error: 'Truck not found', reference },
        { status: 404 }
      );
    }

    return NextResponse.json(truck);
  } catch (error) {
    console.error('Error fetching truck:', error);
    return NextResponse.json(
      { error: 'Failed to fetch truck', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
