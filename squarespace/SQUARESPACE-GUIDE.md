# PT3 Holdings — Squarespace 7.1 Implementation Guide

## Overview

This guide explains how to implement the PT3 Holdings corporate website design within Squarespace 7.1. The standalone HTML/CSS/JS website in the parent folder serves as the definitive design reference. This guide maps that design onto Squarespace's editor model.

---

## Step 1 — Create the Site and Select a Template

1. Log in to Squarespace and create a new site
2. When prompted to select a template, choose **"Hester"**
   - Hester has minimal default styling, full-width section support, and clean typographic scaffolding that the PT3 custom CSS can override cleanly
   - Avoid image-heavy portfolio templates (Brine, Skye, Horizon) — they apply strong aesthetic opinions that fight the dark corporate look
3. Click **"Start with this design"**

---

## Step 2 — Configure Color Palette

1. Go to **Design → Site Styles → Colors**
2. Set the five colour palette slots to the following values:

| Slot | Hex Value | Purpose |
|---|---|---|
| 1 | `#0A1628` | Dark Navy (primary background) |
| 2 | `#C9A84C` | Gold (primary accent) |
| 3 | `#0D0D0D` | Near-Black (dark sections) |
| 4 | `#F5F3EE` | Off-White (body text) |
| 5 | `#2C3E50` | Charcoal (mid-tone) |

---

## Step 3 — Configure Fonts

1. Go to **Design → Site Styles → Fonts**
2. Set:
   - **Heading Font**: Montserrat → Weight 600
   - **Body Font**: Inter → Weight 300
3. Note: Cormorant Garamond (used for display headlines) is loaded via `@import` in the custom CSS — it does not need to be set in Site Styles

---

## Step 4 — Inject Custom CSS

1. Go to **Design → Custom CSS**
2. Click inside the CSS editor
3. Copy the entire contents of `squarespace/custom.css` from this project and paste it into the editor
4. Click **Save**

This CSS handles:
- Cormorant Garamond font import
- Global dark navy background
- Navigation styling and transitions
- Button styling (gold filled + gold outline)
- Card hover effects
- Form gold-border styling
- Footer dark background
- Utility classes for Code Blocks

---

## Step 5 — Page Structure

Create the following pages in **Pages → Main Navigation**:

| Page Name | Slug |
|---|---|
| Home | `/` (index) |
| About | `/about` |
| Our Companies | `/companies` |
| Investment | `/investment` |
| Contact | `/contact` |

---

## Step 6 — Global Code Injection (Header & Footer)

### Header Code Injection
Go to **Settings → Advanced → Code Injection → Header**.

Add the following to ensure Google Fonts preconnect before anything renders:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

### Footer Code Injection
Go to **Settings → Advanced → Code Injection → Footer**.

Add the custom scroll-reveal script:

```html
<script>
(function() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.pt3-reveal').forEach(function(el) {
    obs.observe(el);
  });
})();
</script>
```

---

## Step 7 — Home Page Construction

Build the home page using Squarespace's **Section** editor. Add sections in this order:

### Section 1: Hero (Full-Screen Banner)
- Add a **Banner** section
- Set background: **Dark Overlay** → `rgba(10,22,40,0.95)`
- **No background image is needed** — the dark gradient is the design
- Add a **Text** block:
  ```
  [Eyebrow — use class pt3-eyebrow in HTML block]:
  PT3 Holdings · Building Value. Creating Legacy.
  
  [H1 — Cormorant Garamond via custom CSS]:
  A Diversified Legacy of Excellence
  
  [Paragraph]:
  Five world-class subsidiaries. One unified vision.
  ```
- Add two **Button** blocks side by side:
  - Button 1: "Explore Our Companies" → `/companies` → Style: Primary (gold filled)
  - Button 2: "Investment Enquiries" → `/investment` → Style: Secondary (gold outline)

### Section 2: About Snippet
- Add a **2-column** section with a **60/40 split**
- Left column: Text blocks (H2 + paragraph + ghost button link)
- Right column: 3 stacked stat items (use **Code Block** for custom HTML):
  ```html
  <div style="border-left:2px solid #8B6E2A; padding-left:1.5rem; margin-bottom:2rem;">
    <div class="pt3-stat-number">5</div>
    <div style="font-family:'Montserrat',sans-serif;font-size:0.7rem;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:#9A968E;">Operating Subsidiaries</div>
  </div>
  ```
  Repeat for the other two stats.

### Section 3: Our Companies Grid
- Add a **Summary** block set to **Grid** layout with **3 columns**
- Each item in the Summary block represents one subsidiary
- Use the **Custom Summary Layout** option to control title, description, and a link

### Section 4: Differentiators (3 pillars)
- Add a **3-column** section
- Each column: icon (embedded SVG in Code Block) + H3 + paragraph

### Section 5: Investment CTA Band
- Add a full-width **Background Color** section (set to `#0D0D0D`)
- Center-aligned: Eyebrow → H2 → Paragraph → Button

---

## Step 8 — About Page

| Section | Squarespace Block | Notes |
|---|---|---|
| Page Hero | Banner + Text | 60vh height, dark background |
| Mission & Vision | 2-column with Divider | Use Code Block for gold vertical line |
| Company Story | Text Block (narrow width) | Enable "Center Layout" in settings |
| Core Values | 4-column section | Each column: number + value name + description |
| Leadership | Summary Block (3-up grid) | Team member cards with circular images |

---

## Step 9 — Our Companies Page

Each subsidiary is a full-width section using alternating **2-column layouts**:

1. Add a **2-column section**
2. **Odd subsidiaries** (Titan, Capital, Royal): Image left / Text right
3. **Even subsidiaries** (Visa Global, Lumera): Text left / Image right
4. For the visual side: embed a **Code Block** with the CSS gradient background pattern (copy from the standalone HTML file's `.company-visual-inner` element)
5. For the text side: Sector tag (Code Block with `.pt3-eyebrow`) + H2 + paragraph + service tags + CTA button

**Gold separator between sections:**
Add a full-width 1px line section between each subsidiary section:
```html
<div style="width:100%;height:1px;background:rgba(201,168,76,0.15);"></div>
```

---

## Step 10 — Investment Page

| Section | Block | Notes |
|---|---|---|
| Page Hero | Banner | |
| 3 Key Stats | 3-column | Use Code Block `.pt3-stat-number` styling |
| Investment Thesis | Text Block (narrow) | Pull quote uses Code Block with left gold border |
| Sector Tabs | Code Block | Copy the tab HTML/JS from the standalone site's `investment.html` |
| Process Timeline | Code Block | Copy the timeline HTML from `investment.html` |
| Investor Types | 3-column section | |
| CTA Band | Full-width Banner | |

**For the Sector Tabs:** Squarespace does not have a native tab component. Use a **Code Block** and paste the full HTML + inline `<style>` + `<script>` from `investment.html`'s sector tabs section. The JS will work inside Squarespace's Code Blocks.

---

## Step 11 — Contact Page

1. Add a **2-column section** (50/50 split)
2. **Left column** — Squarespace **Form Block**:
   - Add fields: Name, Company, Email, Phone, Message
   - Add a Dropdown field for Enquiry Type
   - Button text: "Send Enquiry"
   - Style the button via Custom CSS (already handled)
   - Connect form storage: **Form Block → Storage → Google Drive** or **Email** notification
3. **Right column** — Text Block with contact details
4. Add a second section below with the 3-pillar "How Can We Help" grid

**Pre-fill from URL params:** Squarespace Form Blocks don't support native URL param pre-fill. If this is required, add a Code Block above the form with this snippet:
```html
<script>
  document.addEventListener('DOMContentLoaded', function() {
    var params = new URLSearchParams(window.location.search);
    var type = params.get('type');
    if (type) {
      var select = document.querySelector('[data-type="select"] select');
      if (select) select.value = type;
    }
  });
</script>
```

---

## Step 12 — Logo Handling

**Important:** The existing logo file is a JPG. For best results in Squarespace (especially in the navigation where the logo needs to sit on a transparent/dark background):

1. Use `logo/pt3_holdings_logo_noBG.png` (transparent background PNG already available)
2. In the Squarespace editor: **Design → Logo & Title → Upload Logo**
3. Set **Logo Height** to 44px in Site Styles

If the logo has a dark navy background (matching the navbar), the JPG will work adequately when the nav has its dark background applied. Test on a white-background page to confirm.

---

## Step 13 — SEO Configuration

For each page:
1. Click the page in the Pages panel → click the gear icon → **SEO** tab
2. Set a unique **Page Title** (e.g., "About PT3 Holdings — Building Value. Creating Legacy.")
3. Set a **Meta Description** (under 160 characters)
4. Set the **OG Image** to the PT3 Holdings logo

Go to **Settings → SEO**:
- Site Title: "PT3 Holdings"
- Site Description: "A diversified holding company managing world-class subsidiaries across five high-growth industries."

---

## Step 14 — Analytics

1. Go to **Settings → Analytics**
2. Connect **Google Analytics (GA4)** by entering your GA4 Measurement ID
3. Alternatively, use Squarespace's built-in analytics for basic traffic data

---

## Key Squarespace Limitations and Workarounds

| Limitation | Workaround |
|---|---|
| No native tab component | Use Code Block with HTML/CSS/JS from standalone site |
| No CSS-only horizontal timeline | Use Code Block — copy timeline from `investment.html` |
| Logo JPG on transparent nav | Convert to PNG with transparent background |
| Form Block can't URL-param pre-fill natively | Use JS Code Block above the form |
| Squarespace adds default section padding | Override with `padding: 0 !important` on `.page-section` in Custom CSS |
| Custom font (Cormorant Garamond) not in Squarespace font library | Loaded via `@import` in Custom CSS — works fine |
| Squarespace's animation system conflicts with custom reveals | Disabled via `.sqs-animation-controls { display: none }` in Custom CSS |

---

## Files in This Folder

- `custom.css` — Paste the entire contents of this file into **Design → Custom CSS**
- `SQUARESPACE-GUIDE.md` — This document

## Reference: The Standalone HTML Site

The standalone website files in the parent directory are the ground truth for design intent:
- `index.html` — Home page structure and sections
- `about.html` — About page structure
- `companies.html` — Our Companies page (5 subsidiary sections)
- `investment.html` — Investment page including tab component and timeline
- `contact.html` — Contact page with form
- `assets/css/` — All design tokens and component styles
- `assets/js/` — JavaScript behaviours

When in doubt about how a section should look or behave in Squarespace, refer to the equivalent section in the standalone HTML files.
