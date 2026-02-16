import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

/**
 * Download fiche PDF with proper headers
 * This proxies the PDF and forces download instead of opening in browser
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ficheId: string }> }
) {
  try {
    const { ficheId } = await params;
    
    console.log(`📥 Download request for fiche: ${ficheId}`);
    
    // Get fiche record from database
    const { data: fiche, error } = await supabase
      .from('fiches_techniques')
      .select('*')
      .eq('fiche_number', ficheId)
      .single();
    
    if (error || !fiche) {
      console.error('❌ Fiche not found:', ficheId);
      return NextResponse.json(
        { error: 'Fiche not found' },
        { status: 404 }
      );
    }
    
    // Extract file path from PDF URL
    const pdfUrl = fiche.pdf_url;
    const urlParts = pdfUrl.split('/fiches-techniques/');
    if (urlParts.length < 2) {
      console.error('❌ Invalid PDF URL format');
      return NextResponse.json(
        { error: 'Invalid PDF URL' },
        { status: 500 }
      );
    }
    
    const filePath = urlParts[1];
    
    // Download PDF from Supabase Storage
    const { data: pdfData, error: downloadError } = await supabase
      .storage
      .from('fiches-techniques')
      .download(filePath);
    
    if (downloadError || !pdfData) {
      console.error('❌ Failed to download PDF:', downloadError);
      return NextResponse.json(
        { error: 'Failed to download PDF' },
        { status: 500 }
      );
    }
    
    // Convert blob to buffer
    const buffer = await pdfData.arrayBuffer();
    
    // Generate filename
    const filename = `fiche-technique-${ficheId}.pdf`;
    
    console.log(`✅ Serving PDF: ${filename}`);
    
    // Return PDF with download headers
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
    
  } catch (error) {
    console.error('❌ Error in download-fiche:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
