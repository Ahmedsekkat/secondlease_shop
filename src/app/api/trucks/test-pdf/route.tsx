import { NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import React from 'react';
import TruckFichePDF from '@/lib/pdf-generator';
import { generateQRCode } from '@/lib/pdf-utils';

/**
 * GET /api/trucks/test-pdf
 * Test endpoint to generate a sample PDF
 */
export async function GET() {
  try {
    // Sample truck data for testing
    const sampleTruck = {
      reference: 'SL-123456',
      marque: 'SCANIA',
      modele: 'R490',
      titre: 'Tracteur routier',
      description: 'Full-Air Manual Retarder 2xTanks Standklima Xenon Navi Euro 6. Véhicule en excellent état, entretenu régulièrement, prêt pour longues distances.',
      annee: 2016,
      kilometrage: 930994,
      puissance: 490,
      configuration: '4X2',
      transmission: 'Manual',
      euro: 'Euro 6',
      type_cabine: 'Topline CR19',
      couleur: 'Blanc',
      images: [
        'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200',
      ],
    };

    // Generate QR code
    const qrCodeDataUrl = await generateQRCode('http://localhost:3000/trucks/SL-123456');

    // Add QR code to truck data
    const truckWithQR = {
      ...sampleTruck,
      qrCodeDataUrl,
    };

    // Generate PDF
    const pdfStream = await renderToStream(<TruckFichePDF truck={truckWithQR} />);

    // Convert stream to buffer
    const chunks: Uint8Array[] = [];
    for await (const chunk of pdfStream as any) {
      chunks.push(chunk);
    }
    const pdfBuffer = Buffer.concat(chunks);

    // Return PDF as download
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="test-fiche-technique.pdf"',
        'Content-Length': pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('Error generating test PDF:', error);
    return NextResponse.json(
      { 
        error: 'Failed to generate test PDF', 
        details: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}
