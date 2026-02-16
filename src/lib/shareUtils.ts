/**
 * Web Share API Utilities
 * Provides cross-platform sharing functionality with fallbacks
 */

/**
 * Check if Web Share API is available
 */
export function canShare(): boolean {
  return typeof navigator !== 'undefined' && 'share' in navigator;
}

/**
 * Check if Web Share API supports files
 */
export function canShareFiles(): boolean {
  return canShare() && navigator.canShare && navigator.canShare({ files: [] });
}

/**
 * Share a PDF file using Web Share API
 * Falls back to download if sharing is not available
 */
export async function sharePDF(
  pdfUrl: string,
  fileName: string,
  title: string,
  text?: string
): Promise<{ success: boolean; method: 'shared' | 'downloaded'; error?: string }> {
  try {
    // Fetch the PDF as a blob
    const response = await fetch(pdfUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch PDF: ${response.statusText}`);
    }
    
    const blob = await response.blob();
    const file = new File([blob], fileName, { type: 'application/pdf' });

    // Try Web Share API first (mobile-friendly)
    if (canShareFiles()) {
      try {
        await navigator.share({
          title: title,
          text: text || title,
          files: [file]
        });
        return { success: true, method: 'shared' };
      } catch (shareError: any) {
        // User cancelled or share failed
        if (shareError.name === 'AbortError') {
          return { success: false, method: 'shared', error: 'User cancelled' };
        }
        console.warn('Share failed, falling back to download:', shareError);
      }
    }

    // Fallback to download
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return { success: true, method: 'downloaded' };
  } catch (error) {
    console.error('Error sharing/downloading PDF:', error);
    return {
      success: false,
      method: 'downloaded',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Share a URL (for sharing truck pages)
 */
export async function shareURL(
  url: string,
  title: string,
  text?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    if (canShare()) {
      await navigator.share({
        title: title,
        text: text || title,
        url: url
      });
      return { success: true };
    } else {
      // Fallback: Copy to clipboard
      await navigator.clipboard.writeText(url);
      return { success: true };
    }
  } catch (error: any) {
    if (error.name === 'AbortError') {
      return { success: false, error: 'User cancelled' };
    }
    console.error('Error sharing URL:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Get appropriate share button text based on platform
 */
export function getShareButtonText(locale: string = 'fr'): string {
  const isMobile = typeof window !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  
  const translations: Record<string, { mobile: string; desktop: string }> = {
    fr: { mobile: 'Partager', desktop: 'Partager' },
    en: { mobile: 'Share', desktop: 'Share' },
    es: { mobile: 'Compartir', desktop: 'Compartir' }
  };

  const t = translations[locale] || translations.fr;
  return isMobile ? t.mobile : t.desktop;
}
