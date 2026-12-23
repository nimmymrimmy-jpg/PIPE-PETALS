# PIPE PETALS — Premium Boutique Gift Storefront

A refined, fully responsive e-commerce front-end for **Pipe Petals** — handmade blooms and customized gifts. Built with pure HTML, CSS and JavaScript. Soft floral pastels, elegant typography, smooth interactions and WhatsApp-based ordering.

**Instagram:** [@pipepetals7](https://instagram.com/pipepetals7)

---

## Quick start (local)

1. Download / extract the project folder.
2. Open `index.html` in Chrome, Firefox or Safari  
   **or** use VS Code Live Server / any static server:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```
3. Before accepting real orders, edit `script.js`:
   - Set `WHATSAPP_NUMBER` to your business number (digits only, with country code, e.g. `"919876543210"`).
   - Replace demo products, names, descriptions and prices with your real catalogue.
   - Swap emoji placeholders for real product photos (see below).

---

## Project structure

```
pipe-petals/
├── index.html          # Full homepage + cart + modal + custom form
├── styles.css          # Complete design system & responsive styles
├── script.js           # Products, cart, search, WhatsApp, animations
├── assets/             # (empty) Place real product images here
└── README.md
```

---

## Fully working features

- Responsive layout (desktop, tablet, phone)
- Sticky header + animated mobile menu
- Premium announcement bar
- Hero with entrance animations & decorative flower art
- Category cards that filter the shop
- Product grid with category filters
- Product search (overlay + filter shop by query)
- Product quick-view modal with quantity selector
- Add to cart / remove / increase & decrease quantity
- Live subtotal & cart count
- Smooth cart drawer + empty state
- WhatsApp checkout with pre-filled order message
- Custom order form → structured WhatsApp enquiry
- Bestsellers section
- Brand story, Why Pipe Petals, Moments, Testimonials
- Instagram showcase links
- Newsletter UI (needs email provider to go live)
- Floating petals, custom cursor (desktop), magnetic buttons
- Scroll-triggered reveals & staggered product cards
- `prefers-reduced-motion` support
- Semantic HTML, keyboard-friendly controls, ARIA where needed

---

## Features that need backend / third-party integration

| Feature | Status | What’s needed |
|---------|--------|----------------|
| Real inventory & stock | Front-end only | Database + API |
| Order persistence | WhatsApp handoff only | Backend / CRM |
| Payment gateway | Not included | Razorpay / Stripe + KYC |
| Newsletter storage | UI only | Mailchimp, ConvertKit, etc. |
| Image upload on custom form | Described only | File storage + backend |
| Real product photos | Placeholder system | Add images to `assets/` and update data |
| Live Instagram feed | Static tiles linking to profile | Instagram Basic Display / Graph API |
| Customer accounts | Not included | Auth system |

---

## Replacing product placeholders with real photos

1. Add images to `assets/` (e.g. `assets/blush-bouquet.jpg`).
2. In `script.js`, extend each product object:
   ```js
   { id: 1, name: "The Blush Bouquet", ..., image: "assets/blush-bouquet.jpg" }
   ```
3. Update the card markup in `productCardHTML()` to use:
   ```html
   <img src="${p.image}" alt="${p.name}" loading="lazy">
   ```
   instead of (or alongside) the emoji placeholder.

---

## Upload to GitHub

```bash
cd pipe-petals
git init
git add .
git commit -m "Pipe Petals premium storefront"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pipe-petals.git
git push -u origin main
```

Then enable **GitHub Pages** (Settings → Pages → Deploy from branch `main`) or connect the repo to Netlify / Vercel for free hosting.

---

## Design notes

- **Palette:** ivory / paper, soft blush, rose, sage, lavender, warm ink.
- **Type:** Playfair Display (headings) + DM Sans (body).
- **Animations:** Intentionally restrained. Disabled or simplified when `prefers-reduced-motion` is set or on touch devices (no custom cursor).
- **Stack:** No React, no build step — easy to host as static files.

---

## Before launch checklist

- [ ] Set real `WHATSAPP_NUMBER` in `script.js`
- [ ] Replace demo products & prices
- [ ] Add real product photography
- [ ] Connect newsletter provider (optional)
- [ ] Review legal pages (shipping, returns, privacy) if required
- [ ] Test on real phones and WhatsApp order flow

Made with care for Pipe Petals ✿
