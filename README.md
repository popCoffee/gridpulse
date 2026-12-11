# GridPulse

GridPulse is a geospatial infrastructure-cascade demonstration built with React, TypeScript, Vite, and MapLibre GL JS. Its primary experience is a scenario lab: select a modeled disruption, traverse directed infrastructure dependencies, and inspect downstream arrival times and illustrative exposure. A secondary map view displays synthetic infrastructure, hazard, street-report, and exposure layers.

## Run locally

Requirements: Node.js 20.19+ (Node 22 recommended) and npm.

```bash
npm install
npm test
npm run dev
```

Open the local URL printed by Vite. To create a production bundle:

```bash
npm run build
npm run preview
```

## What's implemented

- Responsive product landing page and scenario workspace.
- MapLibre GL JS interactive map with selectable synthetic assets, dependency links, zoom controls, and four map content layers.
- Three scenario presets with distinct initiating assets and directed dependency graphs.
- Dijkstra shortest-arrival traversal using non-negative modeled propagation lags; each reachable asset is counted once.
- Downstream exposure calculated from the illustrative values attached to reachable assets.
- Downloadable JSON report with model name, assumptions, graph edges, asset IDs, hop counts, arrival times, and exposure totals.
- Automated Node test suite for graph traversal, scenario coverage, and invalid graph input.

## Data and model limitations

This is a working frontend demonstration, not an operational risk platform. All assets, coordinates, dependency edges, propagation lags, hazard markers, street reports, and asset values are synthetic examples. Exposure is a simple sum of illustrative asset-value proxies, not a validated loss estimate. The graph traversal calculates shortest modeled arrival time; it does not estimate failure probability, capacity constraints, repair times, or real-world cascading failure. Scenario outputs are not forecasts.

The basemap uses the public MapLibre demo style and needs an internet connection. If the map provider is unavailable, the scenario engine and reports remain usable, but map tiles may not load.

Not implemented: Supabase/PostGIS persistence and authentication, live hazard feeds, verified infrastructure datasets, user uploads, embeddings/runbook retrieval, realtime collaboration, and production monitoring.

## Deploy a public demo

1. Push this folder to a GitHub repository.
2. Import that repository into Vercel (or another static frontend host).
3. Use the default build command `npm run build` and output directory `dist`.
4. Deploy, then open the host-generated public URL and test the map and all three scenarios.

`vercel.json` includes a single-page-app rewrite. A deployment account and an actual deploy are required to produce a public URL; this project has not been deployed from this workspace.

## Before operational use

Replace synthetic data with licensed and verified sources; validate dependency semantics, spatial proximity, and model assumptions; add server-side authorization, audit logging, monitoring, and provider-failure handling. Never expose Supabase service-role keys in frontend code.
