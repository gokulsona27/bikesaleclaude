# BikeSale

A responsive, frontend-only motorcycle e-commerce storefront built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**, formatted in **Indian Rupees (₹)** and ready to deploy directly to **GitHub Pages**.

## Features

- **Home**: Editorial hero banner, featured lineup, category grid, copyable promotional offers, and rider testimonials.
- **Shop**: Instant search, multi-filter sidebar (category, brand, max INR price, engine cc range), sorting, skeleton loading, and empty states.
- **Product Details**: Multi-view gallery (studio photography + live colorway SVG profile + ergonomics dimensions + technical blueprint), full specifications table, wishlist, compare, cart, and validated **Book Test Ride** modal.
- **Compare**: Side-by-side comparison of up to 3 motorcycles with difference highlighting and quick add-to-cart actions.
- **Cart & Demo Checkout**: Quantity steppers, promo codes (`RIDE5000`, `TOURING10K`, `FESTIVE3`), optional on-road RTO & insurance estimator, validated Indian shipping address form, and a clearly labelled **demo payment** flow.
- **Additional Pages**: Order Confirmation receipt (printable), Wishlist, About, Contact & Showrooms, and 404.
- **Theme & Persistence**: Dark/light mode toggle, `HashRouter` for reliable refreshes on GitHub Pages, and `localStorage` persistence via Context API.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Push this repository to a GitHub repo named `BikeSale`:

```bash
git init
git add .
git commit -m "Initial commit: BikeSale storefront"
git branch -M main
git remote add origin https://github.com/<your-username>/BikeSale.git
git push -u origin main
```

2. Open your repository on GitHub and go to **Settings → Pages → Build and deployment → Source**.
3. Select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` automatically sets `VITE_BASE=/${{ github.event.repository.name }}/` and publishes `./dist` to your GitHub Pages URL (for example `https://gokulsona27.github.io/bikesaleclaude/`).

## Disclaimer

All brands (`Vayun`, `Kestrel`, `Tarmac`, `Aranya`, `Sovereign`), specifications, showroom addresses, and checkout payments in this repository are fictional and intended for demonstration only.
