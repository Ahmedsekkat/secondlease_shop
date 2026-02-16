# Brevo Newsletter Integration Setup

## Overview
The newsletter form on the Second Lease website is now integrated with Brevo (formerly Sendinblue) API to automatically add subscribers to your email list.

## Setup Instructions

### 1. Get Your Brevo API Key

1. Log in to your Brevo account: https://app.brevo.com
2. Go to **Settings** → **SMTP & API** → **API Keys**
3. Click **Generate a new API key**
4. Copy your API key

### 2. Get Your Brevo List ID

1. In Brevo, go to **Contacts** → **Lists**
2. Click on the list you want to use for newsletter subscribers
3. The List ID is in the URL: `https://app.brevo.com/contact/list/id/XXX` (XXX is your list ID)

### 3. Add Environment Variables

Add these variables to your `.env.local` file (for local development) and Vercel environment variables (for production):

```bash
BREVO_API_KEY=your_actual_api_key_here
BREVO_LIST_ID=your_list_id_here
```

#### For Local Development:
Create/update `.env.local` in the project root:
```bash
BREVO_API_KEY=xkeysib-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
BREVO_LIST_ID=2
```

#### For Production (Vercel):
1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add both variables:
   - `BREVO_API_KEY` = your API key
   - `BREVO_LIST_ID` = your list ID
4. Redeploy your application

### 4. Test the Integration

1. Go to your website homepage
2. Scroll to the newsletter section
3. Enter an email address and click "S'abonner"
4. Check your Brevo dashboard to confirm the contact was added

## Features

### ✅ What's Included:

- **Automatic Contact Addition**: Emails are automatically added to your Brevo list
- **Duplicate Handling**: If email already exists, shows friendly message
- **Error Handling**: Proper error messages for failed submissions
- **Source Tracking**: Contacts are tagged with `SOURCE: website_newsletter`
- **Signup Date**: Records when the user subscribed
- **Update Enabled**: Updates existing contacts if they resubscribe

### 📊 Contact Attributes:

Each subscriber gets these attributes in Brevo:
- `SOURCE`: "website_newsletter"
- `SIGNUP_DATE`: ISO timestamp of subscription

## API Endpoint

**Endpoint**: `/api/newsletter`  
**Method**: POST  
**Body**: `{ "email": "user@example.com" }`

### Response Examples:

**Success (New Contact):**
```json
{
  "success": true,
  "message": "Inscription réussie! Merci de vous être abonné à notre newsletter."
}
```

**Success (Existing Contact):**
```json
{
  "success": true,
  "message": "Vous êtes déjà abonné à notre newsletter!"
}
```

**Error:**
```json
{
  "error": "Email invalide"
}
```

## Troubleshooting

### Issue: "Configuration API manquante"
- **Cause**: `BREVO_API_KEY` is not set
- **Solution**: Add the API key to your environment variables

### Issue: Contact not appearing in Brevo
- **Check**: Console logs in Vercel/local terminal
- **Verify**: API key is correct and has proper permissions
- **Confirm**: List ID is correct

### Issue: "duplicate_parameter" error
- **This is normal**: The contact already exists in your list
- **User sees**: "Vous êtes déjà abonné à notre newsletter!"

## Security Notes

- ⚠️ **Never commit** `.env.local` to Git
- ✅ API key is stored securely in environment variables
- ✅ API calls are made server-side only (not exposed to client)
- ✅ Email validation is performed before API call

## Brevo API Documentation

For more information about Brevo API:
- [Brevo API Docs](https://developers.brevo.com/)
- [Create Contact Endpoint](https://developers.brevo.com/reference/createcontact)

## Support

If you need help:
1. Check Brevo API logs in your dashboard
2. Check Vercel function logs for errors
3. Verify environment variables are set correctly
