# Aureka Beauty — Official Website

A static, responsive, and accessible five-page website built for **Aureka Beauty**, a small-batch herbal hair, skin, and body care brand founded on **24 May 2021** by **Taruna Kachhara** in **Udaipur, Rajasthan, India**.

---

## Project Highlights

- **5 Complete Pages:**
  - `index.html` — Brand introduction, botanical hero showcase, trust pillars, category cards, featured products, story teaser, ordering steps, and customer review highlights
  - `products.html` — All 12 herbal formulations with category filters (`All Products`, `Hair Care`, `Skin Care`, `Body & Daily Care`), full ingredient & usage modal, and pre-filled WhatsApp enquiry buttons
  - `about.html` — Founder story of Taruna Kachhara, Udaipur origin, and machine-free home-based small-batch preparation
  - `reviews.html` — Authentic customer review cards and native HTML5 customer feedback videos (with user-controlled playback and no autoplay)
  - `contact.html` — Direct WhatsApp, Instagram, Email, Google Maps location (`Udaipur, Rajasthan`), and an interactive WhatsApp quick enquiry builder
- **12 Formulations:**
  - Products 1–8 display exact prices and pack sizes
  - Products 9–12 display **"Enquire on WhatsApp for Price"**
- **Design & Accessibility:**
  - Botanical luxury colour palette: Forest Green, Warm Ivory, Muted Beige, and Subtle Gold accents
  - Typography: *Cormorant Garamond* headings paired with *Plus Jakarta Sans* body text
  - Subtle scroll-reveal animations (`IntersectionObserver`), smooth transitions, `prefers-reduced-motion` support, keyboard-accessible modals/menus, and zero horizontal overflow on mobile and desktop
- **Static & GitHub Pages Ready:**
  - Built purely with **HTML5, CSS3, and Vanilla JavaScript** (no frameworks, backend, or database)
  - Uses relative paths throughout for compatibility with GitHub Pages repository subpaths

---

## Folder Structure

```text
.
├── index.html
├── products.html
├── about.html
├── reviews.html
├── contact.html
├── README.md
├── .gitignore
├── .nojekyll
├── css/
│   ├── variables.css
│   ├── styles.css
│   └── responsive.css
├── js/
│   ├── products.js
│   └── main.js
└── assets/
    ├── brand/
    │   └── botanical-hero-bg.jpeg
    ├── logo/
    │   └── aureka-beauty-logo.jpeg
    ├── products/
    └── reviews/
```

---

## Preview Locally

1. Open a terminal inside the project folder.
2. Run a lightweight static server (requires Node.js):
   ```powershell
   npx serve .
   ```
   *(Or open the folder in VS Code and launch `index.html` using the **Live Server** extension.)*
3. Open the `http://localhost:...` URL shown in your terminal.

---

## Hosting on GitHub Pages

1. Push the website files (`index.html`, `products.html`, `about.html`, `reviews.html`, `contact.html`, `README.md`, `.nojekyll`, `css/`, `js/`, and `assets/`) to a public GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your site will go live at `https://bhavibapna08-create.github.io/aureka-beauty-website/`.
