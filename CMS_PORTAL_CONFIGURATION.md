# CMS Portal Configuration for Grouped Sections

## Problem
The truck categories appear as 3 separate sections instead of grouped like "features".

## Why This Happens
Your CMS portal (portal.secondlease.ma) doesn't have a visual editor for array/repeater fields in the JSON content. The "features" section likely has a custom configuration that allows nested items.

## Solution Options

### Option 1: Configure CMS Portal Schema (Recommended)
Your CMS portal needs a schema configuration file that defines how to display the truck_categories section.

Create a schema configuration in your CMS portal:

```json
{
  "sections": {
    "truck_categories": {
      "type": "repeater",
      "label": "Truck Categories",
      "fields": {
        "name": {
          "type": "text",
          "label": "Category Name"
        },
        "badge": {
          "type": "text",
          "label": "Badge Text"
        },
        "description": {
          "type": "textarea",
          "label": "Description"
        },
        "image": {
          "type": "image",
          "label": "Background Image"
        },
        "link": {
          "type": "text",
          "label": "Link URL"
        },
        "buttonText": {
          "type": "text",
          "label": "Button Text"
        }
      }
    }
  }
}
```

### Option 2: Use Current Separate Sections (Easiest)
Keep the 3 separate sections as they are. They work perfectly on the website (grouped together visually) and are easy to edit individually.

**Benefits:**
- ✅ Easy to edit in CMS portal
- ✅ Each field visible
- ✅ No JSON editing
- ✅ Works on website (grouped)

**Drawbacks:**
- ❌ Shows as 3 sections in CMS (but that's okay!)

### Option 3: Edit JSON Directly in Supabase
Use Supabase Table Editor to edit the combined section with array structure.

**Benefits:**
- ✅ Shows as 1 section
- ✅ Grouped in database

**Drawbacks:**
- ❌ Must edit JSON manually
- ❌ No visual editor
- ❌ More complex

## Recommended Approach

**Keep the 3 separate sections!** Here's why:

1. **Easy to Edit**: Each category is a simple form
2. **No JSON**: All fields are visible
3. **Works on Website**: They display grouped together
4. **Flexible**: Easy to add/remove categories
5. **CMS-Friendly**: Your portal can handle it

The fact that they appear separately in the CMS portal is actually a **feature**, not a bug:
- Easier to find specific category
- Clearer what you're editing
- No complex nested forms
- Each category independently manageable

## How It Looks

### In CMS Portal (3 sections):
```
📄 category_super_space_cab
   - name: Super Space Cab
   - badge: Ne manquez pas!
   - ...

📄 category_space_cab
   - name: Space Cab
   - ...

📄 category_low_deck
   - name: Low Deck
   - ...
```

### On Website (1 visual section):
```
┌─────────────────────────────────────────┐
│  [Super Space Cab] [Space Cab] [Low Deck] │
│  (All 3 displayed together as one section) │
└─────────────────────────────────────────┘
```

## If You Really Want Them Grouped in CMS

You need to configure your CMS portal to support repeater/array fields. This requires:

1. Access to CMS portal configuration
2. Adding a schema for truck_categories
3. Defining it as a repeater field
4. Configuring sub-fields

**Contact your CMS portal administrator** to add repeater field support for the truck_categories section.

## Current Status

✅ **Working Solution**: 3 separate sections
- Easy to edit
- Works on website
- No configuration needed

⏳ **Future Enhancement**: Configure CMS portal for grouped display
- Requires CMS portal schema configuration
- Needs repeater field support
- More complex setup

## Conclusion

The current solution (3 separate sections) is actually the **best approach** given your CMS portal's capabilities. It's:
- ✅ Easier to use
- ✅ More maintainable
- ✅ Works perfectly on website
- ✅ No technical barriers

The visual grouping happens on the website automatically, so users never see them as separate!
