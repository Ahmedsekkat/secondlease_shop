/**
 * Maps truck cabin versions to their corresponding fiche technique PDF files
 */

export interface PdfMapping {
  [key: string]: string;
}

/**
 * PDF mapping configuration
 * Maps cabin version names to PDF filenames
 */
const PDF_MAPPING: PdfMapping = {
  'Space Cab': '/pdfs/fiches-techniques/space-cab.pdf',
  'Super Space Cab': '/pdfs/fiches-techniques/super-space-cab.pdf',
};

/**
 * Get the PDF URL for a truck's fiche technique based on cabin version
 * @param versionCabine - The cabin version from the truck data
 * @returns PDF URL or null if no matching PDF found
 */
export function getFicheTechniquePdfUrl(versionCabine: string | null | undefined): string | null {
  if (!versionCabine) {
    return null;
  }

  // Direct match
  if (PDF_MAPPING[versionCabine]) {
    return PDF_MAPPING[versionCabine];
  }

  // Try case-insensitive match
  const normalizedVersion = versionCabine.trim();
  const matchingKey = Object.keys(PDF_MAPPING).find(
    key => key.toLowerCase() === normalizedVersion.toLowerCase()
  );

  return matchingKey ? PDF_MAPPING[matchingKey] : null;
}

/**
 * Check if a fiche technique PDF is available for a given cabin version
 * @param versionCabine - The cabin version from the truck data
 * @returns true if PDF is available, false otherwise
 */
export function hasFicheTechniquePdf(versionCabine: string | null | undefined): boolean {
  return getFicheTechniquePdfUrl(versionCabine) !== null;
}

/**
 * Download the fiche technique PDF for a truck
 * @param versionCabine - The cabin version from the truck data
 * @param truckReference - Optional truck reference for filename
 */
export function downloadFicheTechnique(
  versionCabine: string | null | undefined,
  truckReference?: string
): void {
  const pdfUrl = getFicheTechniquePdfUrl(versionCabine);
  
  if (!pdfUrl) {
    console.warn('No fiche technique PDF found for cabin version:', versionCabine);
    return;
  }

  // Create a temporary link and trigger download
  const link = document.createElement('a');
  link.href = pdfUrl;
  
  // Set download filename
  const filename = truckReference 
    ? `fiche-technique-${truckReference}.pdf`
    : `fiche-technique-${versionCabine?.toLowerCase().replace(/\s+/g, '-')}.pdf`;
  
  link.download = filename;
  link.target = '_blank';
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
