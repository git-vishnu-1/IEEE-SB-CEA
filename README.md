# IEEE SB CEA Website

React/Vite implementation of the IEEE Student Branch College of Engineering Adoor website.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## API configuration

By default, the React application uses the example JSON files in `public/data`. To use the maintenance API, set `VITE_API_BASE_URL` to the API base URL and restart Vite:

```bash
VITE_API_BASE_URL=https://api.example.com/v1 npm run dev
```

The contract is documented in `openapi.yaml`.

## Structure

- `src/components` — shared application layout and UI states
- `src/pages` — routed public pages
- `src/services/api.js` — API access and local JSON fallback
- `src/styles` — modular global, layout, component, and page CSS
- `public/assets` — site images and logos
- `public/data` — example content used until an API is configured
