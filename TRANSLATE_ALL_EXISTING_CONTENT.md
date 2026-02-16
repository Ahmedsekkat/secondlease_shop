# Translate All Existing Content

## 🚀 How to Translate All Existing CMS Content

### Step 1: Run Database Migration
```sql
-- In Supabase SQL Editor, run:
ADD_SPANISH_LANGUAGE_SUPPORT.sql
```

This adds:
- `content_es` column for Spanish
- `content_en` column for English (if not exists)
- Translation metadata columns

### Step 2: Trigger Batch Translation

**Option A: Via API (Recommended)**
```bash
# From your terminal:
curl -X GET "http://localhost:3001/api/cms/translate?batch=true"
```

**Option B: Via Browser**
```
Open: http://localhost:3001/api/cms/translate?batch=true
```

### Step 3: Monitor Progress

The API will:
1. ✅ Fetch all active sections
2. ✅ Translate each section (FR → EN & ES)
3. ✅ Update database with translations
4. ✅ Add translation metadata
5. ✅ Return results

Expected time: ~2-3 minutes for all sections

### Step 4: Verify Translations

```sql
-- Check translated content
SELECT 
    section_name,
    content->>'title' as french_title,
    content_en->>'title' as english_title,
    content_es->>'title' as spanish_title,
    last_translated_at
FROM page_content
WHERE page_name = 'home'
ORDER BY order_index;
```

## 🎯 What Gets Translated

### All Text Fields:
- ✅ Titles
- ✅ Subtitles
- ✅ Descriptions
- ✅ Button text
- ✅ Badges
- ✅ Testimonials
- ✅ Features
- ✅ All nested content

### Preserved:
- ❌ Brand names (DAF, Scania, Mercedes, Volvo)
- ❌ Numbers and dates
- ❌ URLs and links
- ❌ Image URLs
- ❌ Technical specifications

## 📊 Translation Quality

### AI Model: GPT-4
- Professional B2B tone
- Industry-specific terminology
- Context-aware translations
- Consistent across all content

### Quality Checks:
- ✅ Length validation
- ✅ Format preservation
- ✅ Brand name preservation
- ✅ Technical term accuracy

## 🔄 Re-translate if Needed

If you update French content and want to re-translate:

```bash
# Re-translate specific section
curl -X POST http://localhost:3001/api/cms/translate \
  -H "Content-Type: application/json" \
  -d '{
    "sectionId": 123,
    "content": { ... }
  }'

# Or re-translate everything
curl -X GET "http://localhost:3001/api/cms/translate?batch=true"
```

## ✅ Success Indicators

After translation, you should see:
- ✅ `content_en` and `content_es` populated
- ✅ `last_translated_at` timestamp
- ✅ `translation_source` = 'ai'
- ✅ All sections translated

## 🌐 Website Language Switching

After translation, the website will automatically:
1. Detect user's language preference
2. Load appropriate content (FR/EN/ES)
3. Show language selector
4. Remember user's choice

## 🎉 You're Done!

Once batch translation completes:
- ✅ All content available in 3 languages
- ✅ Future edits auto-translate on save
- ✅ Professional quality translations
- ✅ No manual work needed

## 🆘 Troubleshooting

### Translation Failed?
- Check OpenAI API key in `.env.local`
- Verify API credits available
- Check console for error messages

### Some Sections Not Translated?
- Check if section is active (`is_active = true`)
- Verify content is not empty
- Re-run batch translation

### Translation Quality Issues?
- Review AI prompt in `aiTranslation.ts`
- Adjust temperature (lower = more consistent)
- Add specific terms to glossary
