import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Create Supabase client with service role (bypasses RLS)
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ reference: string }> }
) {
  try {
    const { reference } = await params;
    
    console.log(`📄 Fiche request for truck: ${reference}`);
    
    // Step 1: Get truck data
    console.log(`🔍 Querying database for truck: ${reference}`);
    const { data: truck, error: truckError } = await supabase
      .from('trucks')
      .select('*')
      .eq('sl_reference', reference)
      .single();
    
    if (truckError) {
      console.error('❌ Database error:', truckError);
    }
    
    if (!truck) {
      console.error('❌ Truck not found in database:', reference);
    } else {
      console.log('✅ Truck found:', { id: truck.id, marque: truck.marque, modele: truck.modele });
    }
    
    if (truckError || !truck) {
      return NextResponse.json(
        { error: 'Truck not found', details: truckError?.message },
        { status: 404 }
      );
    }
    
    console.log(`✅ Truck found: ${truck.marque} ${truck.modele}`);
    
    // Step 2: Check if fiche already exists
    const { data: existingFiche } = await supabase
      .from('fiches_techniques')
      .select('*')
      .eq('truck_id', truck.id)
      .eq('status', 'PUBLISHED')
      .single();
    
    if (existingFiche && existingFiche.pdf_url) {
      console.log(`✅ Existing fiche found, returning cached PDF`);
      
      // Return proxy download URL instead of direct Supabase URL
      const downloadUrl = `/api/download-fiche/${existingFiche.fiche_number}`;
      
      return NextResponse.json({
        success: true,
        exists: true,
        url: downloadUrl,
        fiche_number: existingFiche.fiche_number,
        generated_at: existingFiche.generated_at
      });
    }
    
    // Step 3: No existing fiche - need to generate
    console.log(`📝 No existing fiche, will generate on-demand`);
    
    // Call portal API to generate
    const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL || 'http://localhost:3000';
    const generateUrl = `${portalUrl}/api/fiches/generate-public`;
    
    console.log(`🔗 Calling portal API: ${generateUrl}`);
    
    try {
      const generateResponse = await fetch(generateUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          truck_reference: reference,
          truck_id: truck.id
        })
      });
      
      if (!generateResponse.ok) {
        const errorText = await generateResponse.text();
        console.error('❌ Portal API error:', generateResponse.status, errorText);
        return NextResponse.json(
          { 
            error: 'Failed to generate PDF',
            details: errorText,
            portalUrl: generateUrl
          },
          { status: 500 }
        );
      }
      
      const result = await generateResponse.json();
      
      console.log(`✅ PDF generated successfully:`, result);
      
      // Return proxy download URL
      const downloadUrl = `/api/download-fiche/${result.fiche_number}`;
      
      return NextResponse.json({
        success: true,
        exists: false,
        generated: true,
        url: downloadUrl,
        fiche_number: result.fiche_number
      });
    } catch (fetchError) {
      console.error('❌ Error calling portal API:', fetchError);
      return NextResponse.json(
        { 
          error: 'Failed to connect to portal',
          details: fetchError instanceof Error ? fetchError.message : 'Unknown error',
          portalUrl: generateUrl
        },
        { status: 500 }
      );
    }
    
  } catch (error) {
    console.error('❌ Error in fiche API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
