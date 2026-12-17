/** Pure geometry and label-layout helpers for the illustrated Discover atlas (SSR-safe). */
type Position = number[];
export type Geometry = { type: "Polygon"; coordinates: Position[][] } | { type: "MultiPolygon"; coordinates: Position[][][] };
export type Bounds = { west: number; east: number; south: number; north: number };
export type Rect = { x: number; y: number; width: number; height: number };
export type Project = (lng: number, lat: number) => [number, number];

const COS = Math.cos((13.45 * Math.PI) / 180);

/** Equirectangular projection corrected for The Gambia's latitude, fitted and centred in rect. */
export function makeProjection(bounds: Bounds, rect: Rect): Project {
  const spanX = (bounds.east - bounds.west) * COS;
  const spanY = bounds.north - bounds.south;
  const scale = Math.min(rect.width / spanX, rect.height / spanY);
  const offsetX = rect.x + (rect.width - spanX * scale) / 2;
  const offsetY = rect.y + (rect.height - spanY * scale) / 2;
  return (lng, lat) => [offsetX + (lng - bounds.west) * COS * scale, offsetY + (bounds.north - lat) * scale];
}

export function geometryPath(geometry: Geometry, project: Project) {
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  let d = "";
  for (const polygon of polygons) for (const ring of polygon) {
    let lastX = 0, lastY = 0, started = false;
    for (const point of ring) {
      const lng = point[0], lat = point[1];
      if (lng === undefined || lat === undefined) continue;
      const [x, y] = project(lng, lat);
      if (started && Math.abs(x - lastX) < 0.6 && Math.abs(y - lastY) < 0.6) continue;
      d += `${started ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      started = true; lastX = x; lastY = y;
    }
    if (started) d += "Z";
  }
  return d;
}

export type LabelInput = { id: string; ideal: number; size: number };

/** Places labels on one axis as close to their ideal centres as possible without overlap. Returns centres. */
export function packLabels(items: LabelInput[], min: number, max: number, gap: number) {
  type Cluster = { items: LabelInput[]; start: number; width: number };
  const place = (cluster: Cluster) => {
    let offset = 0, sum = 0;
    for (const item of cluster.items) { sum += item.ideal - offset - item.size / 2; offset += item.size + gap; }
    cluster.width = offset - gap;
    cluster.start = Math.max(min, Math.min(sum / cluster.items.length, max - cluster.width));
  };
  const clusters: Cluster[] = [];
  for (const item of [...items].sort((a, b) => a.ideal - b.ideal)) {
    const cluster: Cluster = { items: [item], start: 0, width: 0 };
    place(cluster);
    clusters.push(cluster);
    while (clusters.length > 1) {
      const last = clusters[clusters.length - 1]!;
      const prev = clusters[clusters.length - 2]!;
      if (prev.start + prev.width + gap <= last.start) break;
      prev.items.push(...last.items);
      clusters.pop();
      place(prev);
    }
  }
  const centres = new Map<string, number>();
  for (const cluster of clusters) {
    let position = cluster.start;
    for (const item of cluster.items) { centres.set(item.id, position + item.size / 2); position += item.size + gap; }
  }
  return centres;
}

/** Approximate pill width for a 13px semibold label. */
export const pillWidth = (name: string) => Math.round(name.length * 7.3 + 28);

/**
 * Orders elbow-leader jogs so lines never cross: when one leader's horizontal run passes another
 * town's dot, or another leader's run passes this label, this leader must turn nearer the label row.
 * Returns the jog coordinate between nearRow and nearMap.
 */
export function assignJogs(items: { id: string; dot: number; label: number }[], nearRow: number, nearMap: number) {
  const within = (value: number, a: number, b: number) => value > Math.min(a, b) + 0.5 && value < Math.max(a, b) - 0.5;
  const rank = new Map(items.map(item => [item.id, 0]));
  for (let pass = 0; pass < items.length; pass++) {
    let changed = false;
    for (const a of items) for (const b of items) {
      if (a === b) continue;
      // a must be nearer the row than b → b's rank must exceed a's.
      if (within(b.dot, a.dot, a.label) || within(a.label, b.dot, b.label)) {
        const next = (rank.get(a.id) ?? 0) + 1;
        if ((rank.get(b.id) ?? 0) < next) { rank.set(b.id, next); changed = true; }
      }
    }
    if (!changed) break;
  }
  const max = Math.max(1, ...rank.values());
  return new Map(items.map(item => [item.id, nearRow + ((rank.get(item.id) ?? 0) / max) * (nearMap - nearRow)]));
}

/** The entry whose dot lies closest to a point, or undefined when none is within reach. */
export function nearestWithin<T extends { dot: readonly [number, number] }>(items: readonly T[], x: number, y: number, reach: number): T | undefined {
  let best: T | undefined;
  let bestDistance = reach;
  for (const item of items) {
    const distance = Math.hypot(item.dot[0] - x, item.dot[1] - y);
    if (distance <= bestDistance) { best = item; bestDistance = distance; }
  }
  return best;
}
