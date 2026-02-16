import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { contactFormSchema, sanitizeContactForm } from '@/lib/validation';
import { isRateLimited, getRemainingRequests, getResetTime } from '@/lib/rate-limit';
import { z } from 'zod';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: NextRequest) {
  try {
    // Get client IP address for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';

    // Check rate limit: 5 requests per minute
    if (isRateLimited(ip, 5, 60000)) {
      const resetIn = getResetTime(ip);
      return NextResponse.json(
        { 
          error: 'Trop de demandes. Veuillez réessayer dans quelques instants.',
          retryAfter: resetIn
        },
        { 
          status: 429,
          headers: {
            'Retry-After': resetIn.toString(),
            'X-RateLimit-Limit': '5',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': resetIn.toString()
          }
        }
      );
    }

    const body = await request.json();
    
    // Map form fields to validation schema
    const formData = {
      name: body.customer_name || body.name,
      email: body.email,
      phone: body.phone || undefined,
      address: body.address || undefined,
      message: body.message
    };

    // Step 1: Validate input with Zod
    const validatedData = contactFormSchema.parse(formData);
    
    // Step 2: Sanitize input to prevent XSS
    const sanitizedData = sanitizeContactForm(validatedData);

    // Step 3: Insert inquiry into database
    const { data, error } = await supabase
      .from('inquiries')
      .insert([
        {
          customer_name: sanitizedData.name,
          email: sanitizedData.email,
          phone: sanitizedData.phone || null,
          address: sanitizedData.address || null,
          message: sanitizedData.message,
          source: body.source || 'website_contact_form',
          status: 'PAS_ENCORE',
          created_at: new Date().toISOString()
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Error creating inquiry:', error);
      return NextResponse.json(
        { error: 'Failed to create inquiry' },
        { status: 500 }
      );
    }

    // Add rate limit headers to successful response
    const remaining = getRemainingRequests(ip, 5);
    return NextResponse.json(
      { 
        success: true, 
        inquiry: data,
        message: 'Inquiry created successfully' 
      },
      { 
        status: 201,
        headers: {
          'X-RateLimit-Limit': '5',
          'X-RateLimit-Remaining': remaining.toString()
        }
      }
    );
  } catch (error) {
    // Handle validation errors
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Invalid input data',
          details: error.issues.map((err: z.ZodIssue) => ({
            field: err.path.join('.'),
            message: err.message
          }))
        },
        { status: 400 }
      );
    }

    console.error('Error in POST /api/inquiries:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let query = supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching inquiries:', error);
      return NextResponse.json(
        { error: 'Failed to fetch inquiries' },
        { status: 500 }
      );
    }

    return NextResponse.json({ inquiries: data }, { status: 200 });
  } catch (error) {
    console.error('Error in GET /api/inquiries:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
