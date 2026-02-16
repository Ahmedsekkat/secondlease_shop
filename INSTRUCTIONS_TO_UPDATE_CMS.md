# How to Update CMS Content

## Current Situation

You have a CMS portal at `portal.secondlease.ma` that shows the sections, but you need to:
1. Populate the database with the modern content
2. Be able to edit slides and sections

## Solution: 2 Steps

### Step 1: Run the SQL Script (REQUIRED FIRST)

1. **Go to Supabase Dashboard**
   - URL: https://supabase.com/dashboard
   - Login to your project

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Copy and Paste**
   - Open file: `UPDATE_ALL_CMS_CONTENT.sql`
   - Copy ALL the content
   - Paste into Supabase SQL Editor

4. **Run the Script**
   - Click "Run" button
   - Wait for success message
   - You should see: "✅ ALL CMS CONTENT UPDATED SUCCESSFULLY!"

### Step 2: Verify in Your Website

1. **Refresh Your Website**
   ```
   http://localhost:3000
   ```

2. **Check All Pages**
   - Homepage: Should show 3-slide hero
   - Services: Should show modern sections
   - About: Should show company info
   - Contact: Should show contact form

### Step 3: Edit in CMS Portal

After running the SQL script, go to your CMS portal:
```
https://portal.secondlease.ma/dashboard/cms/visual
```

The sections should now be populated with data and you can:
- ✅ Edit existing slides
- ✅ Add new slides
- ✅ Delete slides
- ✅ Reorder sections

---

## If CMS Portal Doesn't Support Editing

If your CMS portal doesn't allow editing the slides array, you have 2 options:

### Option A: Edit Directly in Database

1. Go to Supabase Dashboard
2. Click "Table Editor"
3. Find "page_content" table
4. Click on the row you want to edit
5. Edit the JSON in the "content" column
6. Save

### Option B: Use SQL to Update Specific Sections

Example: Update hero slider slides:

```sql
UPDATE page_content
SET content = jsonb_build_object(
    'slides', jsonb_build_array(
        jsonb_build_object(
            'title', 'Your New Title',
            'subtitle', 'Your Subtitle',
            'description', 'Your Description',
            'image', 'https://your-image-url.com/image.jpg',
            'ctaText', 'Button Text',
            'ctaLink', '/your-link'
        )
        -- Add more slides here
    )
)
WHERE page_name = 'home' AND section_name = 'hero_slider';
```

---

## Quick Reference: What Each File Does

| File | Purpose |
|------|---------|
| `UPDATE_ALL_CMS_CONTENT.sql` | **Main file** - Updates all pages at once |
| `UPDATE_HOMEPAGE_CMS_FINAL.sql` | Updates only homepage |
| `ADD_BLOG_SECTION_TO_HOMEPAGE.sql` | Adds blog section |
| `CHECK_PAGE_CONTENT_STRUCTURE.sql` | Checks table structure |

---

## Troubleshooting

### Problem: "Hero slider not showing"
**Solution:** Make sure you ran `UPDATE_ALL_CMS_CONTENT.sql` first

### Problem: "Can't edit slides in CMS"
**Solution:** 
1. Check if CMS portal supports array editing
2. Use Supabase Table Editor instead
3. Or use SQL UPDATE statements

### Problem: "Changes not appearing on website"
**Solution:**
1. Clear browser cache (Ctrl+Shift+R)
2. Check if section is_active = true
3. Check order_index is correct

---

## Content Structure

### Hero Slider Content Format:
```json
{
  "slides": [
    {
      "title": "Main Title",
      "subtitle": "Subtitle",
      "description": "Description text",
      "image": "https://image-url.com/image.jpg",
      "ctaText": "Button Text",
      "ctaLink": "/link-url"
    }
  ]
}
```

### Features Content Format:
```json
{
  "title": "Section Title",
  "subtitle": "Section Subtitle",
  "features": [
    {
      "icon": "Shield",
      "title": "Feature Title",
      "description": "Feature description"
    }
  ]
}
```

---

## Next Steps

1. ✅ Run `UPDATE_ALL_CMS_CONTENT.sql` in Supabase
2. ✅ Refresh website to verify
3. ✅ Use CMS portal or Supabase to edit
4. ✅ Test all changes

---

## Need Help?

If you need a custom admin panel built into your Next.js app for easier editing, let me know and I can create one!
