# How to Prevent Test Leads from Cluttering Database

## Problem
Every form submission creates a lead in the database, including test submissions. This resulted in 1000+ test leads.

## Solutions

### Solution 1: Use Test Mode (Recommended for Development)
Add a test mode that doesn't save to database:

```typescript
// In demande-offre/page.tsx
const IS_TEST_MODE = process.env.NODE_ENV === 'development';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (IS_TEST_MODE) {
    console.log('TEST MODE - Not saving to database:', formData);
    setIsSuccess(true);
    return; // Don't actually save
  }
  
  // Normal save logic...
};
```

### Solution 2: Add Test Flag to Leads
Mark test leads so they can be filtered out:

```typescript
// In api/leads/route.ts
{
  ...data,
  is_test: data.email.includes('test') || data.email.includes('youness'),
  source: 'form'
}
```

Then filter in CRM:
```sql
SELECT * FROM leads WHERE is_test = false;
```

### Solution 3: Use Separate Test Database
- Development: Use test database
- Production: Use production database

### Solution 4: Clean Up Regularly
Run cleanup script weekly:
```sql
DELETE FROM leads 
WHERE created_at < NOW() - INTERVAL '7 days'
  AND (email LIKE '%test%' OR nom_prenom = 'test');
```

## Immediate Action Required

1. **Clean up existing test data:**
   ```bash
   # Run CLEANUP_TEST_LEADS.sql in Supabase
   ```

2. **Add test mode to form** (prevents future clutter)

3. **Add is_test flag** to distinguish test vs real leads

## Best Practice Going Forward

- Use test email: `test@example.com`
- Add `is_test: true` flag during development
- Clean up test data before production
- Use separate databases for dev/prod
