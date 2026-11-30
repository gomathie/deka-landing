# DEKA Central — Marketing Landing Page

Marketing landing page for **DEKA Central** (`dekaerp.com`), built with **Vue 3 + Vite** and optimized for deployment to **Cloudflare Pages**.

---

## 🎨 Brand Design System

Built strictly following the official DEKA Central brand guide and palette:

| Token | Hex | Usage |
|---|---|---|
| **Dark / Charcoal** | `#1F2933` | Primary text, dark backgrounds, headers |
| **Warm Gray** | `#7C7A73` | Secondary text, subtle borders |
| **Amber** | `#FF9F1C` | Primary brand accent, CTAs, interactive highlights |
| **Sand / Cream** | `#E6E2DA` | Section backgrounds, contrast blocks |
| **Off-White** | `#F5F6F8` | Page background |

Brand assets are located in:
- `public/logos/logo-full-light.svg` (wordmark for light backgrounds)
- `public/logos/logo-full-dark.svg` (wordmark for dark backgrounds)
- `public/logos/logo.svg` (icon mark)
- `public/logos/og-image.png` (1200×630 social share card — **generated**, see below)
- `landing-page-brief.md` (official project specification & copy guidelines)

### Social share image

Facebook, LinkedIn, Slack and X all reject SVG for `og:image`, so the share card
ships as a PNG. `scripts/og-card.html` is the source; `npm run build:og`
rasterises it to `public/logos/og-image.png` at 1200×630 using the system Chrome
or Edge in headless mode — no image dependency. Edit the card and re-run the
script to change it; `index.html` already carries the matching `og:image:width`,
`og:image:height` and `twitter:card="summary_large_image"` tags.

---

## 🚀 Sections & Features

1. **Header**: Responsive navbar with DEKA logo, smooth anchor scrolling, mobile drawer menu with blur backdrop, and direct links to application portal.
2. **Hero Section**: Value proposition headline, amber gradient highlights, quick meta pills (Hosted/Self-Hosted, 7 Languages, Built-in Multi-Company), and modular ERP hub visual.
3. **Problem Section**: Side-by-side comparison ("Without DEKA" vs "With DEKA") highlighting the transition from spreadsheet chaos to unified single-system operations.
4. **Modules Section**: 4 categorized capability cards:
   - **Sell**: Sales, Invoicing, Contacts, Customer Portal
   - **Buy**: Purchasing, Accounting, Payments
   - **Make & Move**: Inventory, Manufacturing, Products, Barcode
   - **Run the Business**: Projects & Timesheets, Employees, Time Off, Maintenance
5. **Benefits Section**: Outcome-focused benefits (Quotation to payment with zero re-keying, stock matching reality, transaction-based month-end close, discussion threads on records, granular role-based permissions).
6. **Multi-Company Differentiator**: Dark container spotlighting DEKA's core differentiator — multi-company data separation with one-click company switcher mockup.
7. **Deployment Options**: Side-by-side comparison between **Cloud Hosted** and **Self-Hosted** deployment models, plus 5 language support badges (English, Arabic RTL, French, Spanish, Brazilian Portuguese).
8. **Closing CTA**: High-impact closing call-to-action with amber glow.
9. **Footer**: Brand mark, quick links, copyright, and technology credit (Laravel & Filament).

---

## 🔗 Action Destination Routing

Per the project brief:
- **Get Started / CTAs**: `https://cloud.dekaerp.com`
- **Sign In**: `https://cloud.dekaerp.com` (the app routes unauthenticated visitors to its login screen)

---

## 📚 User Guide (`/guide`)

The guide lives in the app (Help → Guide). The public `/guide` is a copy of the
app's **user** guide only (decision 2026-11-30), so the two never drift apart.
Admin and super-admin guides stay inside the app. Edit articles in the app
(`dekaerp/plugins/webkul/support/resources/data/guide.json`), never here.

| File | Maintained by |
|---|---|
| `src/data/appGuide.js` | **Generated** by `scripts/sync-app-guide.mjs` — do not edit |
| `src/data/guideData.js` | Re-exports the generated guide |

```bash
# Copy the app's user guide (reads ../dekaerp by default)
npm run build:guide

# Or point it at another copy of guide.json
npm run build:guide -- path/to/guide.json

# Regenerate public/sitemap.xml from the routes + guide data
npm run build:sitemap
```

The script also emits two small companion modules so the marketing pages can
link to and count the documentation without loading the whole corpus:
`src/data/guideStats.js` (totals, used by the homepage stats band) and
`src/data/guideIndex.js` (titles only, used by `/sitemap`). The guide route itself
is lazy-loaded, so the documentation never lands in the landing-page bundle.

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## ☁️ Deploying to Cloudflare Pages

### Option 1: Git Integration (Recommended)
1. Push this repository to **GitHub** or **GitLab**.
2. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select this repository and configure build settings:
   - **Framework preset**: `Vite` (or `Vue`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version**: `18` or `20` (add environment variable `NODE_VERSION = 20` if prompted)
4. Click **Save and Deploy**.

### Option 2: Direct Upload via Wrangler CLI
```bash
# Install Wrangler globally or use npx
npx wrangler pages deploy dist --project-name=deka-landing
```

> **Note on SPA Routing:** The repository includes `public/_redirects` with `/* /index.html 200` to ensure proper routing on Cloudflare Pages.