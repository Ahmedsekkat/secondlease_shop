# Facebook Pixel Implementation Guide

## ✅ What Was Implemented

Facebook Pixel tracking has been successfully added to your Second Lease website. The implementation includes:

1. **FacebookPixelScript Component** - Loads the Facebook Pixel base code
2. **Integration in Layout** - Automatically tracks all page views
3. **Environment Variable Support** - Secure configuration

---

## 📋 Setup Instructions

### Step 1: Get Your Facebook Pixel ID

1. Go to [Facebook Events Manager](https://business.facebook.com/events_manager)
2. Select your Pixel or create a new one
3. Copy your Pixel ID (it's a number like `123456789012345`)

### Step 2: Add Pixel ID to Environment Variables

Create or update your `.env.local` file in the root of your project:

```bash
# Add this line with your actual Pixel ID
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=123456789012345
```

**Important:** 
- Replace `123456789012345` with your actual Facebook Pixel ID
- The variable must start with `NEXT_PUBLIC_` to be accessible in the browser
- Never commit `.env.local` to version control (it should be in `.gitignore`)

### Step 3: Restart Your Development Server

After adding the environment variable:

```bash
# Stop the current server (Ctrl+C)
# Then restart it
npm run dev
```

---

## 🎯 What Gets Tracked

The implementation automatically tracks:

- ✅ **PageView** - Every time a user visits any page
- ✅ **Route Changes** - When users navigate between pages (SPA navigation)
- ✅ **Multi-language Support** - Works across all locales (fr, en, es)

---

## 🧪 Testing Your Pixel

### Method 1: Facebook Pixel Helper (Recommended)

1. Install [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc) Chrome extension
2. Visit your website
3. Click the extension icon - it should show your Pixel ID and events

### Method 2: Browser Console

1. Open your website
2. Open browser DevTools (F12)
3. Go to Console tab
4. Type: `fbq('track', 'PageView')` - should execute without errors
5. Check Network tab for requests to `facebook.net`

### Method 3: Facebook Events Manager

1. Go to [Facebook Events Manager](https://business.facebook.com/events_manager)
2. Select your Pixel
3. Click "Test Events"
4. Visit your website
5. You should see events appearing in real-time

---

## 📊 Custom Event Tracking (Optional)

You can track custom events like form submissions, button clicks, etc.

### Example: Track Contact Form Submission

```tsx
'use client';

declare global {
  interface Window {
    fbq?: (action: string, event: string, params?: any) => void;
  }
}

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Track the event
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'Contact', {
        content_name: 'Contact Form',
      });
    }
    
    // Your form submission logic...
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Your form fields */}
    </form>
  );
}
```

### Common Facebook Events

```typescript
// Lead generation
window.fbq('track', 'Lead');

// Add to cart
window.fbq('track', 'AddToCart');

// Purchase
window.fbq('track', 'Purchase', { value: 100, currency: 'MAD' });

// Search
window.fbq('track', 'Search', { search_string: 'camion' });

// View content
window.fbq('track', 'ViewContent', { content_name: 'Truck Details' });
```

---

## 🔒 Privacy & GDPR Compliance

### Important Considerations

1. **Cookie Consent**: You should implement a cookie consent banner before loading Facebook Pixel
2. **Privacy Policy**: Update your privacy policy to mention Facebook Pixel usage
3. **Data Processing**: Ensure compliance with GDPR and local data protection laws

### Conditional Loading (Optional)

If you want to load the Pixel only after user consent:

```tsx
// In your cookie consent component
const handleAcceptCookies = () => {
  localStorage.setItem('cookieConsent', 'true');
  // Reload to initialize Facebook Pixel
  window.location.reload();
};

// In FacebookPixelScript.tsx
export default function FacebookPixelScript({ pixelId }: FacebookPixelScriptProps) {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    setHasConsent(consent === 'true');
  }, []);

  if (!pixelId || !hasConsent) return null;
  
  // ... rest of the component
}
```

---

## 🐛 Troubleshooting

### Pixel Not Loading

1. **Check Environment Variable**
   ```bash
   # In your terminal
   echo $NEXT_PUBLIC_FACEBOOK_PIXEL_ID
   ```
   Should output your Pixel ID

2. **Check Browser Console**
   - Look for errors related to `fbq`
   - Check if script is blocked by ad blockers

3. **Verify Script Tag**
   - View page source
   - Search for `fbevents.js`
   - Should see the Facebook Pixel script

### Events Not Showing in Events Manager

1. **Wait a few minutes** - Events can take 1-5 minutes to appear
2. **Check Pixel Status** - Ensure Pixel is active in Events Manager
3. **Verify Pixel ID** - Double-check you're using the correct ID
4. **Test in Incognito** - Disable browser extensions that might block tracking

### Development vs Production

- In development, Pixel will track events but they might be marked as "Test Events"
- In production, ensure your domain is verified in Facebook Business Manager

---

## 📁 Files Created

```
src/components/
├── FacebookPixelScript.tsx    # Main Pixel implementation
└── FacebookPixel.tsx           # Alternative implementation (not used)

.env.example                    # Environment variable template
FACEBOOK_PIXEL_SETUP.md        # This documentation
```

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Add `NEXT_PUBLIC_FACEBOOK_PIXEL_ID` to your hosting platform's environment variables
- [ ] Test Pixel on staging environment
- [ ] Verify events in Facebook Events Manager
- [ ] Update privacy policy
- [ ] Implement cookie consent (if required)
- [ ] Verify domain in Facebook Business Manager

---

## 📚 Additional Resources

- [Facebook Pixel Documentation](https://developers.facebook.com/docs/meta-pixel)
- [Facebook Events Manager](https://business.facebook.com/events_manager)
- [Pixel Helper Chrome Extension](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)
- [Standard Events Reference](https://developers.facebook.com/docs/meta-pixel/reference)

---

## 💡 Tips

1. **Use Standard Events** when possible - they're optimized for Facebook's algorithm
2. **Test thoroughly** before launching ad campaigns
3. **Monitor regularly** in Events Manager to ensure tracking is working
4. **Set up Conversions API** for server-side tracking (advanced)
5. **Create Custom Audiences** based on Pixel data for retargeting

---

## Support

If you encounter issues:
1. Check Facebook Pixel Helper extension
2. Review browser console for errors
3. Verify environment variables are set correctly
4. Test in incognito mode to rule out browser extensions
