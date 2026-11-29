import type { Feature, FeatureCollection, Polygon, LineString } from 'geojson';

export type StrataMapMode = 'isometric' | 'topographic' | 'tactical' | 'standard';
export type StrataMapDataSource = 'osm-live' | 'procedural';

export interface StrataLayerVisibility {
  terrain: boolean;
  contours: boolean;
  buildings: boolean;
  roads: boolean;
  overlays: boolean;
}

export type StrataMarkerType =
  | 'airport'
  | 'transit'
  | 'education'
  | 'supermarket'
  | 'corporate'
  | 'industrial'
  | 'civic'
  | 'custom';

export interface StrataMapMarker {
  id: string;
  type: StrataMarkerType;
  label: string;
  lng: number;
  lat: number;
}

export interface StrataMapPreset {
  id: string;
  label: string;
  region: string;
  center: [number, number];
  zoom: number;
  pitch: number;
  bearing: number;
  perimeterRadiusM: number;
  markers: StrataMapMarker[];
}

export const ICON_CATEGORIES: Array<{
  id: 'all' | Exclude<StrataMarkerType, 'custom'>;
  label: string;
  meta: string;
}> = [
  { id: 'all', label: 'All Key Places', meta: 'LIVE' },
  { id: 'airport', label: 'Airports', meta: '0' },
  { id: 'transit', label: 'Train & Transit', meta: '0' },
  { id: 'education', label: 'Schools & Universities', meta: '0' },
  { id: 'supermarket', label: 'Supermarkets & Malls', meta: '0' },
  { id: 'corporate', label: 'Company HQs & Offices', meta: '0' },
  { id: 'industrial', label: 'Factories & Industrial', meta: '0' },
  { id: 'civic', label: 'Hospitals & Civic', meta: '0' },
];

export const MAP_PRESETS: StrataMapPreset[] = [
  {
    id: 'innsbruck',
    label: 'Innsbruck — Alpine Valley',
    region: '47.269° N · 11.393° E',
    center: [11.3928, 47.2692],
    zoom: 14.3,
    pitch: 60,
    bearing: -24,
    perimeterRadiusM: 520,
    markers: [
      { id: 'p-inn-ap', type: 'airport', label: 'Innsbruck Airport (INN)', lng: 11.344, lat: 47.2602 },
      { id: 'p-inn-hb', type: 'transit', label: 'Innsbruck Hauptbahnhof', lng: 11.4008, lat: 47.2632 },
      { id: 'p-inn-uni', type: 'education', label: 'University of Innsbruck', lng: 11.3842, lat: 47.2633 },
      { id: 'p-inn-sup', type: 'supermarket', label: 'Sillpark Center', lng: 11.4046, lat: 47.2654 },
      { id: 'p-inn-hq', type: 'corporate', label: 'Tyrol Commerce HQ', lng: 11.3958, lat: 47.2678 },
      { id: 'p-inn-ind', type: 'industrial', label: 'Rossau Industrial Works', lng: 11.4255, lat: 47.2718 },
      { id: 'p-inn-civ', type: 'civic', label: 'University Hospital Innsbruck', lng: 11.3862, lat: 47.2622 },
    ],
  },
  {
    id: 'tokyo',
    label: 'Tokyo — Shinjuku Basin',
    region: '35.690° N · 139.696° E',
    center: [139.6955, 35.6895],
    zoom: 15.0,
    pitch: 62,
    bearing: 32,
    perimeterRadiusM: 420,
    markers: [
      { id: 'p-tyo-stn', type: 'transit', label: 'Shinjuku Station', lng: 139.7005, lat: 35.6896 },
      { id: 'p-tyo-hq1', type: 'corporate', label: 'Shinjuku Park Tower HQ', lng: 139.6908, lat: 35.6856 },
      { id: 'p-tyo-hq2', type: 'corporate', label: 'Metropolitan Gov Complex', lng: 139.6917, lat: 35.6896 },
      { id: 'p-tyo-edu', type: 'education', label: 'Kogakuin University', lng: 139.6956, lat: 35.6912 },
      { id: 'p-tyo-sup', type: 'supermarket', label: 'Takashimaya Times Square', lng: 139.7024, lat: 35.6875 },
      { id: 'p-tyo-civ', type: 'civic', label: 'Tokyo Medical Center', lng: 139.6941, lat: 35.6942 },
      { id: 'p-tyo-ind', type: 'industrial', label: 'Nishi-Shinjuku Plant Grid', lng: 139.6878, lat: 35.6924 },
    ],
  },
  {
    id: 'sf',
    label: 'San Francisco — Coastal Hills',
    region: '37.789° N · 122.409° W',
    center: [-122.4092, 37.7895],
    zoom: 14.9,
    pitch: 58,
    bearing: -35,
    perimeterRadiusM: 460,
    markers: [
      { id: 'p-sf-stn', type: 'transit', label: 'Montgomery BART Station', lng: -122.4014, lat: 37.7894 },
      { id: 'p-sf-hq1', type: 'corporate', label: 'Salesforce Tower HQ', lng: -122.397, lat: 37.7897 },
      { id: 'p-sf-edu', type: 'education', label: 'Academy of Art Campus', lng: -122.4005, lat: 37.7877 },
      { id: 'p-sf-sup', type: 'supermarket', label: 'Trader Joe’s Market', lng: -122.4059, lat: 37.7862 },
      { id: 'p-sf-civ', type: 'civic', label: 'St. Francis Memorial', lng: -122.4163, lat: 37.7894 },
      { id: 'p-sf-ind', type: 'industrial', label: 'SoMa Works District', lng: -122.4088, lat: 37.7818 },
      { id: 'p-sf-ap', type: 'airport', label: 'SF Bay Heliport Terminal', lng: -122.3895, lat: 37.7918 },
    ],
  },
  {
    id: 'zurich',
    label: 'Zurich — River & Ridges',
    region: '47.377° N · 8.542° E',
    center: [8.5417, 47.3769],
    zoom: 14.6,
    pitch: 56,
    bearing: 18,
    perimeterRadiusM: 480,
    markers: [
      { id: 'p-zrh-hb', type: 'transit', label: 'Zürich Hauptbahnhof', lng: 8.5402, lat: 47.3779 },
      { id: 'p-zrh-eth', type: 'education', label: 'ETH Zürich / University', lng: 8.5482, lat: 47.3765 },
      { id: 'p-zrh-sup', type: 'supermarket', label: 'Coop Bahnhofbrücke', lng: 8.5435, lat: 47.3759 },
      { id: 'p-zrh-hq', type: 'corporate', label: 'Paradeplatz Financial HQ', lng: 8.5389, lat: 47.3697 },
      { id: 'p-zrh-civ', type: 'civic', label: 'University Hospital Zurich', lng: 8.5504, lat: 47.3772 },
      { id: 'p-zrh-ind', type: 'industrial', label: 'Escher-Wyss Works', lng: 8.5228, lat: 47.3885 },
      { id: 'p-zrh-ap', type: 'airport', label: 'Zurich Airport (ZRH)', lng: 8.5492, lat: 47.4647 },
    ],
  },
];

export function buildRadarRingGeoJSON(
  center: [number, number],
  radiusMeters: number
): FeatureCollection {
  const [lng0, lat0] = center;
  const latRad = (lat0 * Math.PI) / 180;
  const mPerDegLat = 111320;
  const mPerDegLng = 111320 * Math.cos(latRad);

  const makeRing = (r: number, steps = 64): [number, number][] => {
    const coords: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      coords.push([
        lng0 + (Math.cos(a) * r) / mPerDegLng,
        lat0 + (Math.sin(a) * r) / mPerDegLat,
      ]);
    }
    return coords;
  };

  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { role: 'zone' },
        geometry: { type: 'Polygon', coordinates: [makeRing(radiusMeters)] },
      },
      {
        type: 'Feature',
        properties: { role: 'inner-ring' },
        geometry: { type: 'LineString', coordinates: makeRing(radiusMeters * 0.52) },
      },
      {
        type: 'Feature',
        properties: { role: 'outer-ring' },
        geometry: { type: 'LineString', coordinates: makeRing(radiusMeters) },
      },
    ],
  };
}

export interface ProceduralSectorData {
  terrainBands: FeatureCollection<Polygon>;
  contours: FeatureCollection<LineString>;
  water: FeatureCollection<Polygon>;
  roads: FeatureCollection<LineString>;
  buildings: FeatureCollection<Polygon>;
}

/**
 * Generates decoupled procedural terrain elevation bands, contour isolines,
 * river valley, arterial roads, and varied-height architectural footprints
 * centered around the active preset coordinates.
 */
export function buildProceduralSectorGeoJSON(center: [number, number]): ProceduralSectorData {
  const [cLng, cLat] = center;
  const latRad = (cLat * Math.PI) / 180;
  const toLng = (metersX: number) => cLng + metersX / (111320 * Math.cos(latRad));
  const toLat = (metersY: number) => cLat + metersY / 111320;
  const pt = (mx: number, my: number): [number, number] => [toLng(mx), toLat(my)];

  const terrainBands: Feature<Polygon>[] = [];
  const contours: Feature<LineString>[] = [];

  // Two opposing terrain ridges flanking a central valley (creates continuous rough terrain relief)
  const ridgeCenters = [
    { x: -720, y: 580, peak: 340, rx: 880, ry: 680 },
    { x: 780, y: -520, peak: 290, rx: 840, ry: 720 },
    { x: 640, y: 690, peak: 240, rx: 640, ry: 540 },
  ];

  const levels = [100, 140, 180, 220, 260, 300];
  ridgeCenters.forEach((ridge, rIdx) => {
    levels.forEach((ele, lIdx) => {
      if (ele > ridge.peak) return;
      const t = 1 - ele / (ridge.peak + 40);
      const steps = 36;
      const ring: [number, number][] = [];
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const wobble =
          1 +
          0.14 * Math.sin(a * 3 + rIdx * 1.7 + lIdx * 0.4) +
          0.08 * Math.cos(a * 5 - rIdx);
        const mx = ridge.x + Math.cos(a) * ridge.rx * t * wobble;
        const my = ridge.y + Math.sin(a) * ridge.ry * t * wobble;
        ring.push(pt(mx, my));
      }
      terrainBands.push({
        type: 'Feature',
        properties: { ele, height: (lIdx + 1) * 8, shade: lIdx },
        geometry: { type: 'Polygon', coordinates: [ring] },
      });
      contours.push({
        type: 'Feature',
        properties: { ele, level: lIdx % 2 === 0 ? 1 : 0 },
        geometry: { type: 'LineString', coordinates: ring },
      });
    });
  });

  // Winding valley river channel
  const riverLeft: [number, number][] = [];
  const riverRight: [number, number][] = [];
  for (let i = -14; i <= 14; i++) {
    const mx = i * 110;
    const centerMy = Math.sin(i * 0.35) * 210 - i * 28;
    const width = 42 + Math.cos(i * 0.5) * 10;
    riverLeft.push(pt(mx, centerMy + width));
    riverRight.unshift(pt(mx, centerMy - width));
  }
  const water: FeatureCollection<Polygon> = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { kind: 'river' },
        geometry: { type: 'Polygon', coordinates: [[...riverLeft, ...riverRight, riverLeft[0]]] },
      },
    ],
  };

  // Arterial & secondary street grid
  const roads: Feature<LineString>[] = [];
  for (let x = -900; x <= 900; x += 225) {
    roads.push({
      type: 'Feature',
      properties: { cls: x === 0 ? 'primary' : 'secondary' },
      geometry: {
        type: 'LineString',
        coordinates: [pt(x, -950), pt(x + Math.sin(x) * 25, 0), pt(x, 950)],
      },
    });
  }
  for (let y = -900; y <= 900; y += 225) {
    roads.push({
      type: 'Feature',
      properties: { cls: y === 0 ? 'primary' : 'secondary' },
      geometry: {
        type: 'LineString',
        coordinates: [pt(-950, y), pt(0, y + Math.cos(y) * 20), pt(950, y)],
      },
    });
  }

  // Varied-height 3D architectural blocks arranged in realistic city blocks
  const buildings: Feature<Polygon>[] = [];
  for (let gx = -4; gx <= 4; gx++) {
    for (let gy = -4; gy <= 4; gy++) {
      const bx = gx * 195 + 85;
      const by = gy * 195 + 85;
      // Leave river channel clear
      const riverY = Math.sin((bx / 110) * 0.35) * 210 - (bx / 110) * 28;
      if (Math.abs(by - riverY) < 95) continue;

      const seed = Math.abs(Math.sin(gx * 12.9898 + gy * 78.233) * 43758.5453) % 1;
      const subCount = seed > 0.55 ? 2 : 1;

      for (let s = 0; s < subCount; s++) {
        const offsetX = s === 0 ? -24 : 28;
        const offsetY = s === 0 ? 18 : -22;
        const w = 28 + ((seed * 37 + s * 19) % 34);
        const d = 24 + ((seed * 53 + s * 23) % 30);
        const distFromCenter = Math.hypot(bx, by);
        const height =
          distFromCenter < 320
            ? Math.round(28 + seed * 68)
            : Math.round(9 + seed * 28);

        const cx = bx + (subCount === 2 ? offsetX : 0);
        const cy = by + (subCount === 2 ? offsetY : 0);

        buildings.push({
          type: 'Feature',
          properties: { height, levels: Math.max(2, Math.round(height / 3.5)) },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                pt(cx - w, cy - d),
                pt(cx + w, cy - d),
                pt(cx + w, cy + d),
                pt(cx - w, cy + d),
                pt(cx - w, cy - d),
              ],
            ],
          },
        });
      }
    }
  }

  return {
    terrainBands: { type: 'FeatureCollection', features: terrainBands },
    contours: { type: 'FeatureCollection', features: contours },
    water,
    roads: { type: 'FeatureCollection', features: roads },
    buildings: { type: 'FeatureCollection', features: buildings },
  };
}
