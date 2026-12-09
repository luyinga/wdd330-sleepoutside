# Haven & Home

## WDD 330 - Web Frontend Development II

Property listings with saved homes and bundled property photos.

## Run locally

1. Install Node.js 20.19+.
2. Install dependencies with `npm ci`.
3. Start the site with `npm run start`.
4. Open the local URL printed by Vite.

## Listings and images

- Listings are retrieved directly from the public
  `databasesample.com/mock/property-listings/listings` endpoint. No API key is
  required; a network connection is needed to load listings.
- Property photos are bundled under `src/images` and sourced from Pexels.
  They display without an image API key or third-party image request at
  runtime. These are stock photos, not AI-generated images.
- `npm run build` creates the production frontend.

## Other commands

- `npm run lint` runs ESLint.
- `npm run format` formats supported project files.
- `npm run build` builds the production frontend.
