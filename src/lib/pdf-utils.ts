import QRCode from 'qrcode';

/**
 * Generate a QR code as a data URL
 * @param url - The URL to encode in the QR code
 * @returns Promise<string> - Data URL of the QR code image
 */
export async function generateQRCode(url: string): Promise<string> {
  try {
    const qrCodeDataUrl = await QRCode.toDataURL(url, {
      width: 200,
      margin: 1,
      color: {
        dark: '#02294A',
        light: '#FFFFFF',
      },
    });
    return qrCodeDataUrl;
  } catch (error) {
    console.error('Error generating QR code:', error);
    return '';
  }
}

/**
 * Format truck data for PDF generation
 * @param truck - Raw truck data from database
 * @returns Formatted truck data
 */
export function formatTruckForPDF(truck: any) {
  return {
    reference: truck.reference || truck.sl_reference || 'N/A',
    marque: truck.marque || 'N/A',
    modele: truck.modele || 'N/A',
    titre: truck.titre || truck.type || 'Tracteur routier',
    description: truck.description || '',
    annee: truck.annee || new Date().getFullYear(),
    kilometrage: truck.kilometrage || 0,
    puissance: truck.puissance || 0,
    configuration: truck.configuration || '4X2',
    transmission: truck.transmission || 'Manual',
    euro: truck.euro || 'Euro 6',
    type_cabine: truck.type_cabine || truck.cabine || '',
    couleur: truck.couleur || truck.color || '',
    images: truck.images || [],
    caracteristiques: truck.caracteristiques || {},
  };
}

/**
 * Get the full URL for a truck detail page
 * @param reference - Truck reference number
 * @returns Full URL to truck page
 */
export function getTruckPageUrl(reference: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return `${baseUrl}/trucks/${reference}`;
}

/**
 * Generate filename for PDF
 * @param truck - Truck data
 * @returns Formatted filename
 */
export function generatePDFFilename(truck: any): string {
  const ref = truck.reference || truck.sl_reference || 'truck';
  const marque = truck.marque || '';
  const modele = truck.modele || '';
  
  const filename = `fiche-technique-${ref}-${marque}-${modele}`
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
  
  return `${filename}.pdf`;
}
