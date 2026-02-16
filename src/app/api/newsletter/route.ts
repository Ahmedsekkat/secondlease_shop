import { NextRequest, NextResponse } from 'next/server';

// Brevo API configuration
const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_LIST_ID = process.env.BREVO_LIST_ID; // Your Brevo contact list ID

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Email invalide' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!BREVO_API_KEY) {
      console.error('BREVO_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Configuration API manquante' },
        { status: 500 }
      );
    }

    // Add contact to Brevo
    const brevoResponse = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': BREVO_API_KEY,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        listIds: BREVO_LIST_ID ? [parseInt(BREVO_LIST_ID)] : undefined,
        updateEnabled: true, // Update contact if already exists
        attributes: {
          SOURCE: 'website_newsletter',
          SIGNUP_DATE: new Date().toISOString(),
        },
      }),
    });

    const responseData = await brevoResponse.json();

    // Handle different response scenarios
    if (brevoResponse.ok) {
      console.log('✅ Contact added to Brevo:', email);
      return NextResponse.json(
        { 
          success: true, 
          message: 'Inscription réussie! Merci de vous être abonné à notre newsletter.' 
        },
        { status: 201 }
      );
    } else if (brevoResponse.status === 400 && responseData.code === 'duplicate_parameter') {
      // Contact already exists
      console.log('ℹ️ Contact already exists in Brevo:', email);
      return NextResponse.json(
        { 
          success: true, 
          message: 'Vous êtes déjà abonné à notre newsletter!' 
        },
        { status: 200 }
      );
    } else {
      console.error('Brevo API error:', responseData);
      return NextResponse.json(
        { 
          error: 'Erreur lors de l\'inscription',
          details: responseData.message || 'Unknown error'
        },
        { status: brevoResponse.status }
      );
    }
  } catch (error) {
    console.error('Error in newsletter API:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
