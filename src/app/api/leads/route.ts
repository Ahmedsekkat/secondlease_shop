import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// Google Sheets integration
async function syncToGoogleSheets(leadData: any) {
  try {
    const response = await fetch('http://localhost:3000/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leadData),
    });
    
    if (!response.ok) {
      console.error('Failed to sync to Google Sheets:', await response.text());
    } else {
      console.log('✅ Synced to Google Sheets successfully');
    }
  } catch (error) {
    console.error('❌ Error syncing to Google Sheets:', error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    const requiredFields = ['nom_prenom', 'societe', 'ville', 'telephone'];
    for (const field of requiredFields) {
      if (!data[field]) {
        return NextResponse.json(
          { error: `Le champ ${field} est requis` },
          { status: 400 }
        );
      }
    }

    // Check for duplicate lead (same phone within last 24 hours) - using phone since email removed
    if (data.telephone) {
      const { data: existingLeads, error: checkError } = await supabase
        .from('leads')
        .select('id, created_at, truck_reference')
        .eq('telephone', data.telephone)
        .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
        .order('created_at', { ascending: false })
        .limit(1);

      // For AI assistant leads (no truck_reference), check for any duplicate
      // For form leads with truck_reference, check for same truck
      const isDuplicate = existingLeads && existingLeads.length > 0 && (
        !data.truck_reference || // AI assistant lead - any duplicate counts
        existingLeads[0].truck_reference === data.truck_reference // Form lead - same truck
      );

      if (checkError) {
        console.error('Error checking for duplicates:', checkError);
      }

      // If duplicate found within 24 hours, return existing lead
      if (isDuplicate) {
        console.log('Duplicate lead detected, returning existing lead:', existingLeads[0].id);
        return NextResponse.json(
          { 
            success: true, 
            lead: existingLeads[0],
            message: 'Cette demande a déjà été enregistrée récemment.'
          }, 
          { status: 200 }
        );
      }
    }

    // Split nom_prenom into first_name and last_name for compatibility
    const nameParts = data.nom_prenom.split(' ');
    const firstName = nameParts[0] || data.nom_prenom;
    const lastName = nameParts.slice(1).join(' ') || '';
    
    // 0. Get a commercial to assign the lead to (round-robin)
    const { data: comData, error: comError } = await supabase
      .from("members_with_roles")
      .select("id, roles, leads_with_assigned_member(status)")
      .contains("roles", ["CRM_MANAGER", "commercial"]);

    let commercials = [];
    let nbProspectsAssigned = 0;
    let commercialId = null;

    if (comError) {
      console.error(comError);
    } else {
      const commercialsWithCounts = (comData ?? []).map((commercial: any) => {
        const leads = Array.isArray(commercial.leads_with_assigned_member)
          ? commercial.leads_with_assigned_member
          : [];

        const count = leads.filter((l: any) => l.status === "PAS_ENCORE").length;

        return { id: commercial.id, count };
      });

      commercialsWithCounts.sort((a, b) => a.count - b.count);

      const leastBusy = commercialsWithCounts[0];
      commercialId = leastBusy?.id ?? null;
    }

    // Insert lead into database   
    const { data: lead, error } = await supabase
      .from('leads')
      .insert([
        {
          // Form fields
          nom_prenom: data.nom_prenom,
          societe: data.societe,
          nombre_camions: data.nombre_camions ? parseInt(data.nombre_camions) : 0,
          ville: data.ville,
          telephone: data.telephone,
          email: data.email || '-',
          financement: data.financement || 'credit',
          truck_reference: data.truck_reference || null,
          message: data.message || null,
          source: data.source || 'form',
          status: data.status || 'FORM',
          // Legacy fields for compatibility
          first_name: firstName,
          last_name: lastName,
          company: data.societe,
          phone: data.telephone,
          city: data.ville,
          created_at: new Date().toISOString(),
          assigned_to: commercialId,
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error creating lead:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      return NextResponse.json(
        { error: 'Erreur lors de la création du lead', details: error.message },
        { status: 500 }
      );
    }

    // Sync to Google Sheets (non-blocking)
    syncToGoogleSheets(data).catch(err => {
      console.error('Google Sheets sync failed (non-blocking):', err);
    });

    return NextResponse.json({ success: true, lead }, { status: 201 });
  } catch (error) {
    console.error('Error in leads API:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const source = searchParams.get('source');

    let query = supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    // Filter by source if provided
    if (source) {
      query = query.eq('source', source);
    }

    const { data: leads, error } = await query;

    if (error) {
      console.error('Error fetching leads:', error);
      return NextResponse.json(
        { error: 'Erreur lors de la récupération des leads' },
        { status: 500 }
      );
    }

    return NextResponse.json({ leads }, { status: 200 });
  } catch (error) {
    console.error('Error in leads API:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
