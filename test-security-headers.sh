#!/bin/bash

# Security Headers Test Script - Website
# Run this after starting your dev server (npm run dev)

echo "🔒 Testing Website Security Headers..."
echo "================================"
echo ""

# Test local server (adjust port if different)
URL="http://localhost:3000"

echo "Testing URL: $URL"
echo ""

# Fetch headers
HEADERS=$(curl -s -I $URL)

# Check each header
echo "📋 Security Headers Status:"
echo ""

# HSTS
if echo "$HEADERS" | grep -i "strict-transport-security" > /dev/null; then
    echo "✅ HSTS: PRESENT"
    echo "$HEADERS" | grep -i "strict-transport-security"
else
    echo "❌ HSTS: MISSING"
fi
echo ""

# X-Frame-Options
if echo "$HEADERS" | grep -i "x-frame-options" > /dev/null; then
    echo "✅ X-Frame-Options: PRESENT"
    echo "$HEADERS" | grep -i "x-frame-options"
else
    echo "❌ X-Frame-Options: MISSING"
fi
echo ""

# X-Content-Type-Options
if echo "$HEADERS" | grep -i "x-content-type-options" > /dev/null; then
    echo "✅ X-Content-Type-Options: PRESENT"
    echo "$HEADERS" | grep -i "x-content-type-options"
else
    echo "❌ X-Content-Type-Options: MISSING"
fi
echo ""

# X-XSS-Protection
if echo "$HEADERS" | grep -i "x-xss-protection" > /dev/null; then
    echo "✅ X-XSS-Protection: PRESENT"
    echo "$HEADERS" | grep -i "x-xss-protection"
else
    echo "❌ X-XSS-Protection: MISSING"
fi
echo ""

# Referrer-Policy
if echo "$HEADERS" | grep -i "referrer-policy" > /dev/null; then
    echo "✅ Referrer-Policy: PRESENT"
    echo "$HEADERS" | grep -i "referrer-policy"
else
    echo "❌ Referrer-Policy: MISSING"
fi
echo ""

# Permissions-Policy
if echo "$HEADERS" | grep -i "permissions-policy" > /dev/null; then
    echo "✅ Permissions-Policy: PRESENT"
    echo "$HEADERS" | grep -i "permissions-policy"
else
    echo "❌ Permissions-Policy: MISSING"
fi
echo ""

# Content-Security-Policy
if echo "$HEADERS" | grep -i "content-security-policy" > /dev/null; then
    echo "✅ Content-Security-Policy: PRESENT"
    echo "$HEADERS" | grep -i "content-security-policy"
else
    echo "❌ Content-Security-Policy: MISSING"
fi
echo ""

echo "================================"
echo "✅ Website security headers test complete!"
echo ""
echo "📝 Next steps:"
echo "1. Restart dev server if headers are missing"
echo "2. Check browser DevTools → Network → Response Headers"
echo "3. After deployment, test with: https://securityheaders.com"
echo "4. After HTTPS setup, test with: https://hstspreload.org"
