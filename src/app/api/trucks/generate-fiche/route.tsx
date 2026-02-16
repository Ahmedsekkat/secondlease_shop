import { NextRequest, NextResponse } from 'next/server';
import { renderToBuffer } from '@react-pdf/renderer';
import React from 'react';
import fs from 'fs/promises';
import path from 'path';
import TruckFichePDF from '@/lib/pdf-generator';
import { generateQRCode, formatTruckForPDF, getTruckPageUrl, generatePDFFilename } from '@/lib/pdf-utils';

/**
 * POST /api/trucks/generate-fiche
 * Generate and save PDF fiche technique for a truck
 * This endpoint is called by the portal when a truck is created/updated
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const truckData = await request.json();

    if (!truckData || !truckData.reference) {
      return NextResponse.json(
        { error: 'Truck data and reference are required' },
        { status: 400 }
      );
    }

    // Format truck data for PDF
    const formattedTruck = formatTruckForPDF(truckData);

    // Generate QR code for truck page
    const truckPageUrl = getTruckPageUrl(truckData.reference);
    const qrCodeDataUrl = await generateQRCode(truckPageUrl);

    // Add QR code to truck data
    const truckWithQR = {
      ...formattedTruck,
      qrCodeDataUrl,
    };

    // Generate PDF
    const pdfBuffer = await renderToBuffer(<TruckFichePDF truck={truckWithQR} />);

    // Generate filename
    const filename = generatePDFFilename(truckData);

    // Ensure fiches directory exists
    const fichesDir = path.join(process.cwd(), 'public', 'fiches');
    try {
      await fs.mkdir(fichesDir, { recursive: true });
    } catch (error) {
      // Directory might already exist, ignore error
    }

    // Save PDF to public/fiches directory
    const filePath = path.join(fichesDir, filename);
    await fs.writeFile(filePath, pdfBuffer);

    // Generate public URL
    const publicUrl = `/fiches/${filename}`;

    // Return success with URL
    return NextResponse.json({
      success: true,
      message: 'PDF generated successfully',
      url: publicUrl,
      filename: filename,
      reference: truckData.reference,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate PDF',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/trucks/generate-fiche?reference=SL-123456
 * Delete PDF fiche technique for a truck
 * Called when a truck is deleted from portal
 */
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const reference = searchParams.get('reference');

    if (!reference) {
      return NextResponse.json(
        { error: 'Reference parameter is required' },
        { status: 400 }
      );
    }

    // Find and delete the PDF file
    const fichesDir = path.join(process.cwd(), 'public', 'fiches');
    const files = await fs.readdir(fichesDir);
    
    // Find file that matches the reference
    const fileToDelete = files.find(file => 
      file.includes(reference.toLowerCase())
    );

    if (fileToDelete) {
      const filePath = path.join(fichesDir, fileToDelete);
      await fs.unlink(filePath);

      return NextResponse.json({
        success: true,
        message: 'PDF deleted successfully',
        filename: fileToDelete,
        reference: reference,
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'PDF file not found',
        reference: reference,
      }, { status: 404 });
    }
  } catch (error) {
    console.error('Error deleting PDF:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete PDF',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
