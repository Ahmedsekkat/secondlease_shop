import { z } from 'zod';

/**
 * Contact Form Validation Schema
 * Protects against XSS, SQL injection, and invalid data
 */
export const contactFormSchema = z.object({
  name: z.string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom doit contenir moins de 100 caractères')
    .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, 'Le nom ne peut contenir que des lettres, espaces, tirets et apostrophes'),
  
  email: z.string()
    .email('Adresse email invalide')
    .max(255, 'Email trop long')
    .toLowerCase(),
  
  phone: z.string()
    .optional()
    .refine((val) => !val || /^[0-9+\s()-]+$/.test(val), {
      message: 'Format de numéro de téléphone invalide'
    }),
  
  address: z.string()
    .optional()
    .transform(val => val || undefined)
    .refine((val) => !val || val.length <= 500, {
      message: 'Adresse trop longue (max 500 caractères)'
    }),
  
  message: z.string()
    .min(10, 'Le message doit contenir au moins 10 caractères')
    .max(1000, 'Le message doit contenir moins de 1000 caractères')
    .trim()
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

/**
 * Sanitize HTML to prevent XSS attacks
 */
export function sanitizeHtml(dirty: string): string {
  // Remove all HTML tags and dangerous characters
  return dirty
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
}

/**
 * Sanitize contact form data
 */
export function sanitizeContactForm(data: ContactFormData): ContactFormData {
  return {
    name: sanitizeHtml(data.name),
    email: sanitizeHtml(data.email),
    phone: data.phone ? sanitizeHtml(data.phone) : undefined,
    address: data.address ? sanitizeHtml(data.address) : undefined,
    message: sanitizeHtml(data.message),
  };
}

/**
 * Quote Request Form Validation Schema
 * For demande-offre page
 */
export const quoteRequestSchema = z.object({
  name: z.string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom doit contenir moins de 100 caractères')
    .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, 'Le nom ne peut contenir que des lettres'),
  
  email: z.string()
    .email('Adresse email invalide')
    .max(255, 'Email trop long')
    .toLowerCase(),
  
  phone: z.string()
    .min(10, 'Numéro de téléphone requis')
    .regex(/^[0-9+\s()-]+$/, 'Format de téléphone invalide'),
  
  company: z.string()
    .max(200, 'Nom de société trop long')
    .optional(),
  
  message: z.string()
    .min(10, 'Le message doit contenir au moins 10 caractères')
    .max(1000, 'Le message doit contenir moins de 1000 caractères')
    .trim()
});

export type QuoteRequestData = z.infer<typeof quoteRequestSchema>;

/**
 * Truck Search Validation Schema
 * For search inputs
 */
export const truckSearchSchema = z.object({
  query: z.string()
    .min(1, 'Recherche vide')
    .max(100, 'Recherche trop longue')
    .regex(/^[a-zA-Z0-9\s\-]+$/, 'Caractères invalides dans la recherche')
    .trim()
});

export type TruckSearchData = z.infer<typeof truckSearchSchema>;

/**
 * Truck Reference Validation
 * For direct reference lookup
 */
export const truckReferenceSchema = z.string()
  .regex(/^SL-[0-9]+$/, 'Format de référence invalide (ex: SL-123456)')
  .toUpperCase();

/**
 * Newsletter Subscription Schema
 */
export const newsletterSchema = z.object({
  email: z.string()
    .email('Adresse email invalide')
    .max(255, 'Email trop long')
    .toLowerCase()
});

export type NewsletterData = z.infer<typeof newsletterSchema>;

/**
 * Validate and sanitize any form data
 * Returns { success: true, data } or { success: false, errors }
 */
export function validateForm<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: string[] } {
  try {
    const validData = schema.parse(data);
    return { success: true, data: validData };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = error.issues.map((err: z.ZodIssue) => err.message);
      return { success: false, errors };
    }
    return { success: false, errors: ['Erreur de validation'] };
  }
}
