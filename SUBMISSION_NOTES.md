# GridPulse — submission notes

## Project summary
GridPulse is a geospatial infrastructure cascade demo. The main interaction lets a reviewer choose one of three synthetic disruption scenarios, run a directed dependency-graph traversal, inspect impacted assets and shortest modeled arrival times, and export a JSON report. The MapLibre map displays the synthetic asset network and secondary hazard/report/exposure layers.

## Verified in this workspace
- `node --experimental-strip-types --test tests/*.test.mjs`: **4 tests passed**.
- TypeScript/TSX source transpilation syntax check: **passed** for the app, entry point, simulation engine, and Vite config.

## Not verified here
A full dependency install and production Vite build could not be run because this workspace could not resolve `registry.npmjs.org`. Run `npm install`, `npm test`, and `npm run build` on a machine with npm registry access before claiming a production build.

## Important disclosure
The infrastructure catalog, map points, edges, lags, hazard markers, street reports, and exposure values are synthetic. The app does not connect to Supabase, live hazard APIs, verified infrastructure datasets, or user accounts. It is a functional concept demo, not an operational risk assessment or real-world forecast.

## Public URL
No public URL has been created yet. Deploy the Vite app to Vercel using `npm run build` and the `dist` output directory. The Vercel and GitHub integrations must be connected and deployment must complete before a live URL can be shared.
