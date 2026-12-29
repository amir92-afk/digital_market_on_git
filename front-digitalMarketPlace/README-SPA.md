# DigiFile frontend (SPA)

The frontend now has a single HTML entry point: `index.html`.

## Architecture

- `js/app.js` owns browser-history navigation, route resolution, shared shell setup, and dynamic page-module loading.
- `public/views/*.html` contains internal page fragments. These are not standalone browser entry pages.
- `js/<page>.js` modules are loaded only when their route is opened.
- `js/spa-lifecycle.js` lets route modules initialize on SPA navigation while keeping the existing standalone integration-test pages usable.
- `js/site-header.js` renders the shared navigation and cart count.
- `js/authFetch.js` applies the configured API base URL and existing authentication/idempotency behavior.

## Local development

From this directory:

```bash
npm install
npm run dev
```

Open `http://localhost:1234`.

## Production build

```bash
npm install
npm run build
```

Deploy the generated `dist` directory. The hosting provider must rewrite unknown frontend routes to `index.html`; `netlify.toml` contains the Netlify rewrite and `vercel.json` contains the corresponding Vercel rewrite.

## Backend URL

The default API base is `http://127.0.0.1:8080` for local development. Before production deployment, change the `api-base-url` meta tag in `index.html` to the HTTPS URL of the deployed Express API. The backend must allow the deployed frontend origin in `CORS_ORIGINS`.

## URL compatibility

Existing frontend paths and query parameters are retained (for example `product.html?id=42`, `edit-product.html?id=42&seller=true`, and `payment-success.html?authority=...`). The router intercepts internal links and uses the History API; direct navigation is supported by the included SPA rewrites.

## Tests

The existing HTML integration-test fixtures under `tests/` are retained. Run the application and open those fixtures through the development server when checking cart-account isolation, checkout authentication, guest catalog behavior, and product deletion UI.
