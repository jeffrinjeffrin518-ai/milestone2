# Shoply — E-Commerce Storefront

A responsive e-commerce storefront built with React, Vite, React Router and the Fake Store API.

## Features

- Product listing fetched from `https://fakestoreapi.com/products`
- Loading, error and empty states
- Product details at `/product/:id`
- Category filtering, live search and price sorting
- Add to cart from listing and detail pages
- Shared cart state using Context API
- Increase/decrease quantity, remove items and calculate totals
- Cart item count in the navbar
- Cart persistence using `localStorage`
- Responsive layout for mobile, tablet and desktop
- Custom 404 page

## Tech stack

- React 18 and functional components
- Vite
- React Router DOM
- Context API, `useState`, `useEffect`, `useMemo`
- Fetch API
- Plain CSS

## Run locally

1. Install Node.js (18 or newer).
2. Extract this project ZIP and open the folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with `npm run build`.

## API

This project uses the public Fake Store API. No API key is required.

- `GET /products`
- `GET /products/categories`
- `GET /products/:id`

The cart is intentionally stored in React state and browser `localStorage`; it is not sent to the API.

## Deployment

### Vercel
1. Push the project to a public GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

### Netlify
1. Push the project to GitHub and import it in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. The included `public/_redirects` file enables SPA route fallback.

## Git commit suggestions

Make meaningful commits as you complete each part. Example sequence:

1. `chore: create Vite React project`
2. `feat: add application layout and global styles`
3. `feat: add navbar and routing`
4. `feat: fetch products from Fake Store API`
5. `feat: build reusable product card`
6. `feat: add category filter`
7. `feat: add product search`
8. `feat: add price sorting`
9. `feat: add product details page`
10. `feat: add cart context`
11. `feat: add cart quantity and remove actions`
12. `feat: persist cart in local storage`
13. `style: improve responsive layouts`
14. `docs: add project setup and deployment guide`

Do not create fake commits: make each commit after completing the corresponding work.

## AI usage note

AI assistance was used to generate an initial project structure, component implementation, styling and README. Review the code, run it locally, and make sure you can explain the components, hooks, API calls and cart calculations before submitting. Customize the design and add your own screenshots and live deployment URL.

## Before submission

- [ ] Run `npm install` and `npm run dev`
- [ ] Test product listing, filters, search and sorting
- [ ] Test product details and add-to-cart
- [ ] Test cart quantity changes, removal and totals
- [ ] Refresh the page and confirm cart persistence
- [ ] Test a mobile viewport
- [ ] Add your own desktop and mobile screenshots
- [ ] Push to a public GitHub repository
- [ ] Deploy to Vercel or Netlify and add the live URL here
