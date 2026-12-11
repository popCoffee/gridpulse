export type Scenario = 'substation' | 'flood' | 'earthquake';
export type Asset = { id: string; name: string; kind: string; lng: number; lat: number; value: number };
export type Edge = { from: string; to: string; lag: number };
export type Impact = { id: string; hop: number; minutes: number; asset: Asset };

export const assets: Asset[] = [
  { id: 'power', name: 'North substation', kind: 'Power', lng: -122.4194, lat: 37.7749, value: 4200000 },
  { id: 'telecom', name: 'Telecom exchange', kind: 'Telecom', lng: -122.405, lat: 37.789, value: 3100000 },
  { id: 'clinic', name: 'Regional clinic', kind: 'Healthcare', lng: -122.392, lat: 37.762, value: 5200000 },
  { id: 'cold', name: 'Cold storage', kind: 'Supply', lng: -122.431, lat: 37.751, value: 2800000 },
  { id: 'transit', name: 'Transit control', kind: 'Transport', lng: -122.447, lat: 37.781, value: 1900000 },
];

export const edges: Edge[] = [
  { from: 'power', to: 'telecom', lag: 4 },
  { from: 'power', to: 'transit', lag: 6 },
  { from: 'telecom', to: 'clinic', lag: 8 },
  { from: 'transit', to: 'cold', lag: 5 },
  { from: 'clinic', to: 'cold', lag: 3 },
];

export const scenarioGraphs: Record<Scenario, { source: string; edges: Edge[] }> = {
  substation: { source: 'power', edges },
  flood: {
    source: 'transit',
    edges: [
      { from: 'transit', to: 'power', lag: 4 },
      { from: 'transit', to: 'telecom', lag: 6 },
      { from: 'power', to: 'clinic', lag: 7 },
      { from: 'telecom', to: 'cold', lag: 5 },
    ],
  },
  earthquake: {
    source: 'telecom',
    edges: [
      { from: 'telecom', to: 'power', lag: 3 },
      { from: 'telecom', to: 'clinic', lag: 5 },
      { from: 'power', to: 'transit', lag: 8 },
      { from: 'clinic', to: 'cold', lag: 4 },
    ],
  },
};

/** Shortest modeled arrival time through a directed graph with non-negative lags. */
export function traverse(source: string, graph: Edge[] = edges): Impact[] {
  const byId = new Map(assets.map((asset) => [asset.id, asset]));
  if (!byId.has(source)) return [];

  const distance = new Map<string, number>([[source, 0]]);
  const hops = new Map<string, number>([[source, 0]]);
  const settled = new Set<string>();

  while (true) {
    let current: string | undefined;
    let best = Number.POSITIVE_INFINITY;
    for (const [id, minutes] of distance) {
      if (!settled.has(id) && minutes < best) {
        current = id;
        best = minutes;
      }
    }
    if (!current) break;
    settled.add(current);

    for (const edge of graph) {
      if (edge.from !== current || !byId.has(edge.to) || !Number.isFinite(edge.lag) || edge.lag < 0) continue;
      const candidate = best + edge.lag;
      if (candidate < (distance.get(edge.to) ?? Number.POSITIVE_INFINITY)) {
        distance.set(edge.to, candidate);
        hops.set(edge.to, (hops.get(current) ?? 0) + 1);
      }
    }
  }

  return [...distance.entries()]
    .map(([id, minutes]) => ({ id, minutes, hop: hops.get(id) ?? 0, asset: byId.get(id)! }))
    .sort((a, b) => a.minutes - b.minutes || a.asset.name.localeCompare(b.asset.name));
}
