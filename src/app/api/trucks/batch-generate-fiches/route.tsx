import { NextRequest, NextResponse } from 'next/server';
import { renderToBuffer } from '@react-pdf/renderer';
import React from 'react';
import fs from 'fs/promises';
import path from 'path';
import TruckFichePDF from '@/lib/pdf-generator';
import { generateQRCode, formatTruckForPDF, getTruckPageUrl, generatePDFFilename } from '@/lib/pdf-utils';

/**
 * POST /api/trucks/batch-generate-fiches
 * Generate PDFs for multiple trucks at once
 * Useful for initial setup or bulk regeneration
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const { trucks } = await request.json();

    if (!trucks || !Array.isArray(trucks) || trucks.length === 0) {
      return NextResponse.json(
        { error: 'Trucks array is required and must not be empty' },
        { status: 400 }
      );
    }

    // Ensure fiches directory exists
    const fichesDir = path.join(process.cwd(), 'public', 'fiches');
    try {
      await fs.mkdir(fichesDir, { recursive: true });
    } catch (error) {
      // Directory might already exist, ignore error
    }

    const results = [];
    let successCount = 0;
    let failureCount = 0;

    // Process each truck
    for (const truckData of trucks) {
      try {
        if (!truckData.reference) {
          results.push({
            success: false,
            error: 'Missing reference',
            truck: truckData,
          });
          failureCount++;
          continue;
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

        // Save PDF to public/fiches directory
        const filePath = path.join(fichesDir, filename);
        await fs.writeFile(filePath, pdfBuffer);

        // Generate public URL
        const publicUrl = `/fiches/${filename}`;

        results.push({
          success: true,
          reference: truckData.reference,
          url: publicUrl,
          filename: filename,
        });
        successCount++;
      } catch (error) {
        results.push({
          success: false,
          reference: truckData.reference,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
        failureCount++;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Batch generation completed`,
      summary: {
        total: trucks.length,
        successful: successCount,
        failed: failureCount,
      },
      results: results,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in batch generation:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process batch generation',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
