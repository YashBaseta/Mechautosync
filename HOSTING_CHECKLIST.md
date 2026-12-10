# MECHAUTOSYNC Website — Hosting & Pre-Launch Checklist

All website source files are saved in `c:\Users\WISEDV\Documents\Mitesh\Mechvanta`.
Build command: `npm run build` (outputs static files to `dist/`).

## 1. Required Before / Right After Hosting
- **Update contact details** in `src/config/contactConfig.js`:
  - Replace `enquiryEmail: 'YOUR-EMAIL@example.com'` with your official email.
  - Add `whatsappNumber` (digits with country code, e.g. `'9198XXXXXXXX'`) to enable the WhatsApp button.
  - Optionally set `phoneDisplay`.
- **Configure form submission endpoint (recommended)** in `src/config/contactConfig.js`:
  - Set `enquiryApiEndpoint` (e.g. Web3Forms, Formspree, or a custom backend URL) so enquiries submit directly on the website instead of only opening `mailto:`.

## 2. Recommended for Hosting, SEO & Social Sharing
- **Add social share meta tags** in `index.html`:
  - Add `og:url` with your live domain.
  - Add a `1200x630` preview image in `public/` and reference it via `<meta property="og:image" content="..." />` for clean WhatsApp and LinkedIn link previews.
- **Add `robots.txt` and `sitemap.xml`** in `public/`.
- **Add LinkedIn & Demo Video (when ready)**:
  - Add your LinkedIn company page link in `src/components/Footer.jsx` and `src/components/ContactSection.jsx`.
  - Add your promo/demo animation or video section.
- **Optional Privacy / Confidentiality policy note** in the footer if running LinkedIn or Google ads.

## 3. How to Host
- **Vercel / Netlify / Cloudflare Pages (Git-based):**
  1. Create your own GitHub repository for MECHAUTOSYNC (note: the cloned remote currently points to `https://github.com/YashBaseta/Mechvanta.git`).
  2. Push your code, connect the repository, and set:
     - Build command: `npm run build`
     - Output directory: `dist`
- **cPanel / Hostinger / Shared Hosting:**
  1. Run `npm run build`.
  2. Upload everything inside the `dist/` folder to `public_html`.
