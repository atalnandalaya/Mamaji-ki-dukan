# Mamaji Ki Dukan — Website

A static website for **Mamaji Ki Dukan**, a furniture retailer and wholesaler in Agar, Madhya Pradesh, India. Built with plain HTML5, CSS3 and vanilla JavaScript — no frameworks, no build step.

## Folder Structure

```
/index.html          Home page — catalogue, gallery, trust strip
/product.html        Product detail page (bento-grid layout)
/about.html          About the business and owner
/contact.html        Enquiry form, contact info, Google Maps
/css/style.css       All styles
/js/config.js        Business details — single source of truth
/js/products.js      Product catalogue data
/js/main.js          Core JavaScript (header, footer, filters, lightbox, forms)
/images/             Product and owner photos
/README.md           This file
```

## Deploying on GitHub Pages

1. **Create a GitHub repository** (e.g. `mamaji-ki-dukan`).
2. **Push all files** to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mamaji-ki-dukan.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** in your GitHub repo.
4. Under **Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
5. Your site will be live at `https://YOUR_USERNAME.github.io/mamaji-ki-dukan/` within a few minutes.
6. (Optional) Set up a **custom domain** in the Pages settings if you have one.

## What the Owner Must Replace

Before going live, update these items in the code:

| Item | File | What to do |
|------|------|------------|
| **Web3Forms access key** | `js/config.js` → `formAccessKey` | Go to [web3forms.com](https://web3forms.com), enter `mkdagr@gmail.com`, and paste the access key you receive. |
| **Google Maps embed URL** | `js/config.js` → `mapsEmbedSrc` | Search for your shop on Google Maps → Share → Embed → copy the `src` URL from the iframe code. |
| **Google Maps link** | `js/config.js` → `mapsLink` | Copy your shop's direct Google Maps link. |
| **Address** | `js/config.js` → `address` | Confirm the exact address is correct. |
| **Timings** | `js/config.js` → `timings`, `timingsDays` | Confirm the opening hours are correct. |
| **Site URL** | `js/config.js` → `siteUrl` | Set to your GitHub Pages URL (for Open Graph). |
| **Product data** | `js/products.js` | Add more products, photos, dimensions, materials as they become available. |
| **Product images** | `/images/` folder | Add new product photos and reference them in `products.js`. |

## How to Add Products

1. Place your product photo in the `/images/` folder.
2. Open `js/products.js`.
3. Copy the template comment at the top of the file.
4. Fill in all fields (id, ref, name, category, images, etc.).
5. Add the object to the `PRODUCTS` array.
6. Commit and push — the new product will appear on the site.

## How to Get a Web3Forms Key

1. Go to [https://web3forms.com](https://web3forms.com).
2. Enter the email where you want to receive form submissions: `mkdagr@gmail.com`.
3. You will receive an email with your **access key**.
4. Paste the key into `js/config.js` → `formAccessKey` (replace `YOUR_WEB3FORMS_ACCESS_KEY_HERE`).
5. Test the form on your deployed site — submissions will go to your email.

## Testing Checklist

### Links & Navigation
- [ ] All navigation links work (Catalogue, About, Contact, logo → home)
- [ ] Mobile hamburger menu opens and closes correctly
- [ ] "Request Quote" button in header goes to contact page
- [ ] Footer links all work
- [ ] Product cards link to the correct product detail pages

### Product Catalogue (index.html)
- [ ] All products display with correct images and names
- [ ] Category filter checkboxes filter products correctly
- [ ] Use filter (Office / Home / Kids) works correctly
- [ ] Search box filters products by name, category, description
- [ ] "Clear filters" resets all filters and shows all products
- [ ] "No products match" message appears when filters exclude everything
- [ ] Mobile: "Filters" button toggles the sidebar
- [ ] Product numbers (01 /, 02 /, etc.) display correctly

### Product Detail (product.html)
- [ ] Page loads correctly with `?id=corner-sofa-set` (and other IDs)
- [ ] Invalid or missing ID shows "Product Not Found" with link back
- [ ] Photo thumbnails swap the main hero image
- [ ] "Request Quote" opens modal with product name pre-filled
- [ ] WhatsApp button opens WhatsApp with product name in message
- [ ] Related products section shows items from same category
- [ ] Mobile: sticky bottom bar appears with Quote and WhatsApp buttons

### Gallery & Lightbox (index.html)
- [ ] Gallery shows all product images
- [ ] Clicking a photo opens the lightbox
- [ ] Lightbox navigation (prev/next arrows) works
- [ ] Escape key closes lightbox
- [ ] Arrow keys navigate in lightbox
- [ ] Clicking outside the image closes lightbox

### Forms (contact.html + modal)
- [ ] Form validates required fields (name, phone, product)
- [ ] Phone validation rejects invalid numbers
- [ ] Error messages appear below invalid fields
- [ ] Honeypot field is hidden and not fillable
- [ ] Form submits to Web3Forms (after key is set)
- [ ] Success message appears after submission
- [ ] Modal form opens from "Request Quote" buttons across the site

### WhatsApp & Phone
- [ ] Floating WhatsApp button appears on every page (bottom-right)
- [ ] WhatsApp links open correct chat with pre-filled message
- [ ] Mobile call button appears (bottom-left) on mobile only
- [ ] `tel:` links work on mobile devices

### Mobile Responsiveness
- [ ] Test at 360px width — single column, no horizontal scroll
- [ ] Test at 768px width — 2-column grid, sidebar visible
- [ ] Test at 1280px width — full 3-column grid layout
- [ ] Sticky header works at all sizes
- [ ] Text is readable, buttons are tappable (min 44px touch targets)

### Accessibility
- [ ] All images have descriptive alt text
- [ ] Form fields have associated labels
- [ ] Focus states are visible (amber outline)
- [ ] Lightbox is keyboard navigable
- [ ] Mobile menu can be used with keyboard
- [ ] Semantic HTML (header, main, nav, footer, section, article)

### Performance
- [ ] All images use `loading="lazy"`
- [ ] Images have `width` and `height` attributes
- [ ] No heavy JavaScript libraries loaded
- [ ] Site works with JavaScript disabled (content visible, forms won't submit)

### SEO
- [ ] Each page has a unique `<title>` tag
- [ ] Each page has a unique `<meta name="description">`
- [ ] Open Graph tags present on all pages
- [ ] JSON-LD LocalBusiness schema on index.html
