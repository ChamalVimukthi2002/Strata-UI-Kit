import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import type {
  GeoJSONSource,
  LayerSpecification,
  Map as MapLibreMap,
  MapMouseEvent,
  StyleSpecification,
} from 'maplibre-gl';
import type { FeatureCollection, Point } from 'geojson';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import mlcontour from 'maplibre-contour';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  buildProceduralSectorGeoJSON,
  buildRadarRingGeoJSON,
  type StrataLayerVisibility,
  type StrataMapDataSource,
  type StrataMapMarker,
  type StrataMapMode,
  type StrataMapPreset,
  type StrataMarkerType,
} from './strataMapData';
import { strataAudio } from './strataAudio';

// Ensure MapLibre GL JS resolves its module Web Worker cleanly in Vite dev & production builds
maplibregl.setWorkerUrl(maplibreWorkerUrl);

const TERRARIUM_DEM_URL =
  'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png';

// Shared singleton Terrarium DEM source & MapLibre contour protocol
let sharedDemSource: InstanceType<typeof mlcontour.DemSource> | null = null;
let demRegistered = false;

function ensureDemProtocol() {
  if (!sharedDemSource) {
    sharedDemSource = new mlcontour.DemSource({
      url: TERRARIUM_DEM_URL,
      encoding: 'terrarium',
      maxzoom: 13,
      // Use in-thread LocalDemManager to avoid AMD Blob worker failures under Vite
      worker: false,
    });
  }
  if (!demRegistered) {
    sharedDemSource.setupMaplibre(maplibregl);
    demRegistered = true;
  }
  return sharedDemSource;
}

// Cached OpenFreeMap tile template so aerodrome_label (z6-12) overzooms cleanly at z14-20
let cachedOpenFreeMapTiles: string[] | null = null;
let openFreeMapTilesPromise: Promise<string[] | null> | null = null;

function fetchOpenFreeMapTiles(): Promise<string[] | null> {
  if (cachedOpenFreeMapTiles) return Promise.resolve(cachedOpenFreeMapTiles);
  if (!openFreeMapTilesPromise) {
    openFreeMapTilesPromise = fetch('https://tiles.openfreemap.org/planet')
      .then((r) => (r.ok ? r.json() : null))
      .then((json: { tiles?: string[] } | null) => {
        if (json?.tiles && json.tiles.length > 0) {
          cachedOpenFreeMapTiles = json.tiles;
          return cachedOpenFreeMapTiles;
        }
        return null;
      })
      .catch(() => null);
  }
  return openFreeMapTilesPromise;
}

export interface CameraSnapshot {
  lng: number;
  lat: number;
  zoom: number;
  bearing: number;
  pitch: number;
}

export interface InspectedPoiInfo {
  name: string;
  category: string;
  lng: number;
  lat: number;
}

export interface StrataTacticalMapProps {
  mode: StrataMapMode;
  dataSource: StrataMapDataSource;
  preset: StrataMapPreset;
  layers: StrataLayerVisibility;
  selectedCategory: string;
  customMarker: { lng: number; lat: number } | null;
  placingMarker: boolean;
  sunAzimuth?: number;
  onPlaceCustomMarker?: (lngLat: { lng: number; lat: number }) => void;
  onCameraChange?: (cam: CameraSnapshot) => void;
  onPoiCountsChange?: (counts: Record<string, number>) => void;
  onSelectPoi?: (poi: InspectedPoiInfo | null) => void;
  onMapReady?: (map: MapLibreMap) => void;
  onFallbackSuggest?: () => void;
}

function getPalette(isDark: boolean, mode: StrataMapMode) {
  if (isDark) {
    return {
      bg: mode === 'tactical' ? '#171613' : '#1C1B18',
      land: mode === 'tactical' ? '#201E19' : '#23211C',
      park: '#262920',
      water: '#223333',
      roadMajor: '#5C5749',
      roadMinor: '#3B372E',
      contourMinor: 'rgba(218, 212, 187, 0.22)',
      contourMajor: 'rgba(218, 212, 187, 0.56)',
      contourText: '#DAD4BB',
      contourHalo: '#1C1B18',
      hillShadow: '#0A0908',
      hillHighlight: '#595346',
      hillAccent: '#38342C',
      bldgLow: mode === 'tactical' ? '#3B382F' : '#2E2B25',
      bldgMid: mode === 'tactical' ? '#575245' : '#433F36',
      bldgHigh: mode === 'tactical' ? '#78715E' : '#5E584B',
      bldgLine: '#DAD4BB',
      radarFill: 'rgba(212, 98, 73, 0.16)',
      radarStroke: 'rgba(217, 101, 84, 0.85)',
    };
  }

  if (mode === 'tactical') {
    return {
      bg: '#6D6859',
      land: '#7A7463',
      park: '#6F725D',
      water: '#516563',
      roadMajor: '#DAD4BB',
      roadMinor: '#A8A28A',
      contourMinor: 'rgba(218, 212, 187, 0.25)',
      contourMajor: 'rgba(218, 212, 187, 0.62)',
      contourText: '#EFEAD6',
      contourHalo: '#4E4B42',
      hillShadow: '#2C2A23',
      hillHighlight: '#B6AE96',
      hillAccent: '#4E4B42',
      bldgLow: '#8C8570',
      bldgMid: '#A59E87',
      bldgHigh: '#C7BFA4',
      bldgLine: '#3E3B33',
      radarFill: 'rgba(208, 108, 82, 0.22)',
      radarStroke: 'rgba(235, 132, 104, 0.9)',
    };
  }

  return {
    bg: '#DAD4BB',
    land: '#D2CCB3',
    park: '#C4C2A5',
    water: '#93AAA6',
    roadMajor: '#6F6A5B',
    roadMinor: '#B5AE96',
    contourMinor: 'rgba(78, 75, 66, 0.22)',
    contourMajor: 'rgba(78, 75, 66, 0.56)',
    contourText: '#4E4B42',
    contourHalo: '#E1DBC4',
    hillShadow: '#4E4B42',
    hillHighlight: '#F1ECDA',
    hillAccent: '#7A7463',
    bldgLow: '#B8B198',
    bldgMid: '#9B947C',
    bldgHigh: '#7D7661',
    bldgLine: '#4E4B42',
    radarFill: 'rgba(196, 74, 57, 0.14)',
    radarStroke: 'rgba(196, 74, 57, 0.78)',
  };
}

type PinGeoJSON = FeatureCollection<
  Point,
  {
    id: string;
    type: StrataMarkerType;
    label: string;
    icon: string;
    labelIcon: string;
  }
>;

function buildPinsGeoJSON(markers: StrataMapMarker[]): PinGeoJSON {
  return {
    type: 'FeatureCollection',
    features: markers.map((m) => ({
      type: 'Feature',
      properties: {
        id: m.id,
        type: m.type,
        label: m.label,
        icon: `pin-${m.type}`,
        labelIcon: `label-${m.id}`,
      },
      geometry: {
        type: 'Point',
        coordinates: [m.lng, m.lat],
      },
    })),
  };
}

const OSM_POI_LAYER_MAP: Array<{
  layerId: string;
  category: Exclude<StrataMarkerType, 'custom'>;
  categoryLabel: string;
}> = [
  { layerId: 'osm-poi-corporate', category: 'corporate', categoryLabel: 'Company HQ / Office' },
  { layerId: 'osm-poi-industrial', category: 'industrial', categoryLabel: 'Industrial / Factory Zone' },
  { layerId: 'osm-poi-works', category: 'industrial', categoryLabel: 'Factory / Plant' },
  { layerId: 'osm-poi-supermarket', category: 'supermarket', categoryLabel: 'Supermarket / Mall' },
  { layerId: 'osm-poi-education', category: 'education', categoryLabel: 'School / University' },
  { layerId: 'osm-poi-civic', category: 'civic', categoryLabel: 'Hospital / Civic' },
  { layerId: 'osm-poi-transit', category: 'transit', categoryLabel: 'Train / Transit Station' },
  { layerId: 'osm-poi-airport-local', category: 'airport', categoryLabel: 'Airport' },
  { layerId: 'osm-poi-airport', category: 'airport', categoryLabel: 'Airport' },
];

function buildMapStyle(params: {
  mode: StrataMapMode;
  dataSource: StrataMapDataSource;
  preset: StrataMapPreset;
  layers: StrataLayerVisibility;
  selectedCategory: string;
  isDark: boolean;
  sunAzimuth: number;
  pinsData: PinGeoJSON;
  aeroTiles: string[] | null;
}): StyleSpecification {
  const {
    mode,
    dataSource,
    preset,
    layers,
    selectedCategory,
    isDark,
    sunAzimuth,
    pinsData,
    aeroTiles,
  } = params;
  const p = getPalette(isDark, mode);
  const dem = ensureDemProtocol();
  const proc = buildProceduralSectorGeoJSON(preset.center);
  const radar = buildRadarRingGeoJSON(preset.center, preset.perimeterRadiusM);

  const show3dBuildings =
    layers.buildings && (mode === 'isometric' || mode === 'tactical');
  const showFlatBuildings =
    layers.buildings && (mode === 'standard' || mode === 'topographic');
  const showContours =
    layers.contours && (mode === 'topographic' || mode === 'tactical' || mode === 'isometric');
  const showTerrain =
    layers.terrain && mode !== 'standard';
  const showRadar =
    layers.overlays && (mode === 'tactical' || mode === 'isometric');
  const isPoiVisible = (cat: Exclude<StrataMarkerType, 'custom'>) =>
    layers.overlays && (selectedCategory === 'all' || selectedCategory === cat)
      ? 'visible'
      : 'none';

  const sources: StyleSpecification['sources'] = {
    radar: {
      type: 'geojson',
      data: radar,
    },
    pins: {
      type: 'geojson',
      data: pinsData,
    },
    'proc-terrain': {
      type: 'geojson',
      data: proc.terrainBands,
    },
    'proc-contours': {
      type: 'geojson',
      data: proc.contours,
    },
    'proc-water': {
      type: 'geojson',
      data: proc.water,
    },
    'proc-roads': {
      type: 'geojson',
      data: proc.roads,
    },
    'proc-buildings': {
      type: 'geojson',
      data: proc.buildings,
    },
  };

  if (dataSource === 'osm-live') {
    sources.openfreemap = {
      type: 'vector',
      url: 'https://tiles.openfreemap.org/planet',
    };
    if (aeroTiles && aeroTiles.length > 0) {
      sources['openfreemap-aero'] = {
        type: 'vector',
        tiles: aeroTiles,
        minzoom: 6,
        maxzoom: 12,
        attribution: '© OpenFreeMap © OpenStreetMap contributors',
      };
    }
    sources.dem = {
      type: 'raster-dem',
      encoding: 'terrarium',
      tiles: [TERRARIUM_DEM_URL],
      maxzoom: 13,
      tileSize: 256,
      attribution: 'Terrain: Mapzen / AWS Open Data',
    };
    sources['dem-hillshade'] = {
      type: 'raster-dem',
      encoding: 'terrarium',
      tiles: [TERRARIUM_DEM_URL],
      maxzoom: 13,
      tileSize: 256,
    };
    sources.contours = {
      type: 'vector',
      tiles: [
        dem.contourProtocolUrl({
          multiplier: 1,
          thresholds: {
            10: [50, 250],
            12: [25, 100],
            14: [15, 75],
            15: [10, 50],
          },
          elevationKey: 'ele',
          levelKey: 'level',
          contourLayer: 'contours',
        }),
      ],
      maxzoom: 16,
    };
  }

  const styleLayers: LayerSpecification[] = [
    {
      id: 'background',
      type: 'background',
      paint: { 'background-color': p.bg },
    },
  ];

  if (dataSource === 'osm-live') {
    styleLayers.push(
      {
        id: 'osm-landuse',
        type: 'fill',
        source: 'openfreemap',
        'source-layer': 'landuse',
        paint: {
          'fill-color': [
            'match',
            ['get', 'class'],
            'industrial',
            isDark ? '#322921' : '#C8BD9F',
            p.land,
          ],
          'fill-opacity': 0.58,
        },
      },
      {
        id: 'osm-park',
        type: 'fill',
        source: 'openfreemap',
        'source-layer': 'park',
        paint: {
          'fill-color': p.park,
          'fill-opacity': 0.7,
        },
      },
      {
        id: 'osm-water',
        type: 'fill',
        source: 'openfreemap',
        'source-layer': 'water',
        paint: {
          'fill-color': p.water,
        },
      },
      {
        id: 'osm-waterway',
        type: 'line',
        source: 'openfreemap',
        'source-layer': 'waterway',
        paint: {
          'line-color': p.water,
          'line-width': 2,
        },
      },
      {
        id: 'osm-hillshade',
        type: 'hillshade',
        source: 'dem-hillshade',
        layout: {
          visibility: showTerrain ? 'visible' : 'none',
        },
        paint: {
          'hillshade-exaggeration': mode === 'topographic' ? 0.75 : 0.45,
          'hillshade-shadow-color': p.hillShadow,
          'hillshade-highlight-color': p.hillHighlight,
          'hillshade-accent-color': p.hillAccent,
          // CRITICAL: anchored to 'map' (world compass) so rotating never flips lit/shadow slopes
          'hillshade-illumination-anchor': 'map',
          'hillshade-illumination-direction': sunAzimuth,
        },
      },
      {
        id: 'osm-contours-minor',
        type: 'line',
        source: 'contours',
        'source-layer': 'contours',
        filter: ['==', ['get', 'level'], 0],
        layout: {
          visibility: showContours ? 'visible' : 'none',
          'line-join': 'round',
        },
        paint: {
          'line-color': p.contourMinor,
          'line-width': 0.75,
        },
      },
      {
        id: 'osm-contours-major',
        type: 'line',
        source: 'contours',
        'source-layer': 'contours',
        filter: ['>=', ['get', 'level'], 1],
        layout: {
          visibility: showContours ? 'visible' : 'none',
          'line-join': 'round',
        },
        paint: {
          'line-color': p.contourMajor,
          'line-width': mode === 'topographic' ? 1.4 : 1.0,
        },
      },
      {
        id: 'osm-contours-labels',
        type: 'symbol',
        source: 'contours',
        'source-layer': 'contours',
        filter: ['>=', ['get', 'level'], 1],
        layout: {
          visibility: showContours && mode === 'topographic' ? 'visible' : 'none',
          'symbol-placement': 'line',
          'text-field': ['concat', ['to-string', ['get', 'ele']], ' m'],
          'text-font': ['Noto Sans Regular'],
          'text-size': 10,
        },
        paint: {
          'text-color': p.contourText,
          'text-halo-color': p.contourHalo,
          'text-halo-width': 1.2,
        },
      },
      {
        id: 'osm-roads-minor',
        type: 'line',
        source: 'openfreemap',
        'source-layer': 'transportation',
        filter: [
          '!',
          [
            'in',
            ['get', 'class'],
            ['literal', ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'rail', 'ferry']],
          ],
        ],
        layout: {
          visibility: layers.roads ? 'visible' : 'none',
        },
        paint: {
          'line-color': p.roadMinor,
          'line-width': ['interpolate', ['linear'], ['zoom'], 12, 0.5, 16, 2.2, 19, 5],
        },
      },
      {
        id: 'osm-roads-major',
        type: 'line',
        source: 'openfreemap',
        'source-layer': 'transportation',
        filter: ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary', 'tertiary']]],
        layout: {
          visibility: layers.roads ? 'visible' : 'none',
        },
        paint: {
          'line-color': p.roadMajor,
          'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1, 15, 3.5, 19, 9],
        },
      },
      {
        id: 'osm-buildings-flat',
        type: 'fill',
        source: 'openfreemap',
        'source-layer': 'building',
        layout: {
          visibility: showFlatBuildings ? 'visible' : 'none',
        },
        paint: {
          'fill-color': p.bldgMid,
          'fill-outline-color': p.bldgLine,
          'fill-opacity': mode === 'topographic' ? 0.45 : 0.85,
        },
      },
      {
        id: 'osm-buildings-3d',
        type: 'fill-extrusion',
        source: 'openfreemap',
        'source-layer': 'building',
        minzoom: 12,
        filter: ['!=', ['get', 'hide_3d'], true],
        layout: {
          visibility: show3dBuildings ? 'visible' : 'none',
        },
        paint: {
          'fill-extrusion-color': [
            'interpolate',
            ['linear'],
            ['coalesce', ['get', 'render_height'], 6],
            0,
            p.bldgLow,
            24,
            p.bldgMid,
            85,
            p.bldgHigh,
          ],
          'fill-extrusion-height': [
            'interpolate',
            ['linear'],
            ['zoom'],
            12,
            0,
            12.5,
            ['coalesce', ['get', 'render_height'], 6],
          ],
          'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
          'fill-extrusion-opacity': 0.94,
        },
      },
      // Real Important Place Markers from OpenFreeMap (lowest -> highest priority for symbol collision)
      {
        id: 'osm-poi-corporate',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'poi',
        minzoom: 13.5,
        filter: [
          'all',
          ['has', 'name'],
          ['==', ['get', 'class'], 'office'],
          [
            'in',
            ['get', 'subclass'],
            ['literal', ['company', 'research', 'telecommunication', 'government', 'diplomatic']],
          ],
          ['<=', ['coalesce', ['get', 'rank'], 99], 45],
        ],
        layout: {
          visibility: isPoiVisible('corporate'),
          'symbol-sort-key': ['coalesce', ['get', 'rank'], 35],
          'icon-image': 'pin-corporate',
          'icon-anchor': 'center',
          'icon-allow-overlap': false,
          'icon-padding': 4,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 10.5,
          'text-max-width': 11,
          'text-anchor': 'left',
          'text-offset': [1.05, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#EAE4CE',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.2,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-industrial',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'landuse',
        minzoom: 12.5,
        filter: ['==', ['get', 'class'], 'industrial'],
        layout: {
          visibility: isPoiVisible('industrial'),
          'symbol-placement': 'point',
          'symbol-sort-key': 30,
          'icon-image': 'pin-industrial',
          'icon-anchor': 'center',
          'icon-allow-overlap': false,
          'icon-padding': 24,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': 'Industrial / Works',
          'text-font': ['Noto Sans Regular'],
          'text-size': 10.5,
          'text-anchor': 'left',
          'text-offset': [1.05, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#F3D2B3',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.2,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-works',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'poi',
        minzoom: 12,
        filter: [
          'all',
          ['has', 'name'],
          [
            'in',
            ['get', 'subclass'],
            ['literal', ['works', 'factory', 'industrial', 'power_plant', 'substation']],
          ],
        ],
        layout: {
          visibility: isPoiVisible('industrial'),
          'symbol-sort-key': ['coalesce', ['get', 'rank'], 18],
          'icon-image': 'pin-industrial',
          'icon-anchor': 'center',
          'icon-allow-overlap': false,
          'icon-padding': 5,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 11,
          'text-max-width': 11,
          'text-anchor': 'left',
          'text-offset': [1.05, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#F3D2B3',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.2,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-supermarket',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'poi',
        minzoom: 12.8,
        filter: [
          'all',
          ['has', 'name'],
          ['in', ['get', 'subclass'], ['literal', ['supermarket', 'department_store', 'mall']]],
        ],
        layout: {
          visibility: isPoiVisible('supermarket'),
          'symbol-sort-key': ['coalesce', ['get', 'rank'], 22],
          'icon-image': 'pin-supermarket',
          'icon-anchor': 'center',
          'icon-allow-overlap': false,
          'icon-padding': 4,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 11,
          'text-max-width': 11,
          'text-anchor': 'left',
          'text-offset': [1.05, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#F6DDD6',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.2,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-education',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'poi',
        minzoom: 12,
        filter: [
          'all',
          ['has', 'name'],
          [
            'any',
            ['==', ['get', 'class'], 'college'],
            ['all', ['==', ['get', 'class'], 'school'], ['==', ['get', 'subclass'], 'school']],
          ],
        ],
        layout: {
          visibility: isPoiVisible('education'),
          'symbol-sort-key': ['coalesce', ['get', 'rank'], 16],
          'icon-image': 'pin-education',
          'icon-anchor': 'center',
          'icon-allow-overlap': false,
          'icon-padding': 4,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 11,
          'text-max-width': 12,
          'text-anchor': 'left',
          'text-offset': [1.05, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#DCEAD6',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.2,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-civic',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'poi',
        minzoom: 11.8,
        filter: [
          'all',
          ['has', 'name'],
          ['in', ['get', 'class'], ['literal', ['hospital', 'town_hall', 'stadium']]],
          ['<=', ['coalesce', ['get', 'rank'], 99], 25],
        ],
        layout: {
          visibility: isPoiVisible('civic'),
          'symbol-sort-key': ['coalesce', ['get', 'rank'], 12],
          'icon-image': 'pin-civic',
          'icon-anchor': 'center',
          'icon-allow-overlap': false,
          'icon-padding': 4,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 11,
          'text-max-width': 12,
          'text-anchor': 'left',
          'text-offset': [1.05, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#F5D5D0',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.2,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-transit',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'poi',
        minzoom: 11,
        filter: [
          'all',
          ['has', 'name'],
          [
            'any',
            [
              'all',
              ['==', ['get', 'class'], 'railway'],
              ['in', ['get', 'subclass'], ['literal', ['station', 'subway', 'halt', 'light_rail']]],
            ],
            ['==', ['get', 'subclass'], 'bus_station'],
          ],
        ],
        layout: {
          visibility: isPoiVisible('transit'),
          'symbol-sort-key': ['coalesce', ['get', 'rank'], 8],
          'icon-image': 'pin-transit',
          'icon-anchor': 'center',
          'icon-allow-overlap': false,
          'icon-padding': 4,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 11.5,
          'text-max-width': 12,
          'text-anchor': 'left',
          'text-offset': [1.05, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#F7E7C6',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.4,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-airport-local',
        type: 'symbol',
        source: 'openfreemap',
        'source-layer': 'poi',
        minzoom: 10,
        filter: ['all', ['has', 'name'], ['==', ['get', 'class'], 'airport']],
        layout: {
          visibility: isPoiVisible('airport'),
          'symbol-sort-key': 1,
          'icon-image': 'pin-airport',
          'icon-anchor': 'center',
          'icon-allow-overlap': true,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
          'text-font': ['Noto Sans Regular'],
          'text-size': 12,
          'text-max-width': 14,
          'text-anchor': 'left',
          'text-offset': [1.1, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#BDF0EE',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.5,
          'text-halo-blur': 0.3,
        },
      },
      {
        id: 'osm-poi-airport',
        type: 'symbol',
        source: aeroTiles && aeroTiles.length > 0 ? 'openfreemap-aero' : 'openfreemap',
        'source-layer': 'aerodrome_label',
        minzoom: 6,
        filter: ['all', ['has', 'name'], ['!=', ['get', 'class'], 'private']],
        layout: {
          visibility: isPoiVisible('airport'),
          'symbol-sort-key': 0,
          'icon-image': 'pin-airport',
          'icon-anchor': 'center',
          'icon-allow-overlap': true,
          'icon-pitch-alignment': 'viewport',
          'icon-rotation-alignment': 'viewport',
          'text-field': [
            'case',
            ['has', 'iata'],
            [
              'concat',
              ['coalesce', ['get', 'name:en'], ['get', 'name']],
              ' (',
              ['get', 'iata'],
              ')',
            ],
            ['coalesce', ['get', 'name:en'], ['get', 'name']],
          ],
          'text-font': ['Noto Sans Regular'],
          'text-size': 12,
          'text-max-width': 14,
          'text-anchor': 'left',
          'text-offset': [1.1, 0],
          'text-optional': true,
        },
        paint: {
          'text-color': '#BDF0EE',
          'text-halo-color': '#1C1B18',
          'text-halo-width': 2.5,
          'text-halo-blur': 0.3,
        },
      }
    );
  } else {
    // Procedural Offline Sector GeoJSON Layers
    styleLayers.push(
      {
        id: 'proc-terrain-fill',
        type: 'fill',
        source: 'proc-terrain',
        layout: { visibility: showTerrain ? 'visible' : 'none' },
        paint: {
          'fill-color': [
            'interpolate',
            ['linear'],
            ['get', 'ele'],
            100,
            p.land,
            220,
            p.park,
            300,
            p.bldgMid,
          ],
          'fill-opacity': mode === 'topographic' ? 0.65 : 0.48,
        },
      },
      {
        id: 'proc-terrain-rim',
        type: 'line',
        source: 'proc-terrain',
        layout: { visibility: showTerrain ? 'visible' : 'none' },
        paint: {
          'line-color': p.hillShadow,
          'line-width': 2,
          'line-opacity': 0.28,
          'line-translate': [2, 2],
        },
      },
      {
        id: 'proc-water-fill',
        type: 'fill',
        source: 'proc-water',
        paint: { 'fill-color': p.water },
      },
      {
        id: 'proc-contours-line',
        type: 'line',
        source: 'proc-contours',
        layout: { visibility: showContours ? 'visible' : 'none' },
        paint: {
          'line-color': [
            'case',
            ['==', ['get', 'level'], 1],
            p.contourMajor,
            p.contourMinor,
          ],
          'line-width': ['case', ['==', ['get', 'level'], 1], 1.4, 0.8],
        },
      },
      {
        id: 'proc-roads-line',
        type: 'line',
        source: 'proc-roads',
        layout: { visibility: layers.roads ? 'visible' : 'none' },
        paint: {
          'line-color': ['case', ['==', ['get', 'cls'], 'primary'], p.roadMajor, p.roadMinor],
          'line-width': ['case', ['==', ['get', 'cls'], 'primary'], 3.2, 1.4],
        },
      },
      {
        id: 'proc-buildings-flat',
        type: 'fill',
        source: 'proc-buildings',
        layout: { visibility: showFlatBuildings ? 'visible' : 'none' },
        paint: {
          'fill-color': p.bldgMid,
          'fill-outline-color': p.bldgLine,
          'fill-opacity': 0.8,
        },
      },
      {
        id: 'proc-buildings-3d',
        type: 'fill-extrusion',
        source: 'proc-buildings',
        layout: { visibility: show3dBuildings ? 'visible' : 'none' },
        paint: {
          'fill-extrusion-color': [
            'interpolate',
            ['linear'],
            ['get', 'height'],
            8,
            p.bldgLow,
            30,
            p.bldgMid,
            80,
            p.bldgHigh,
          ],
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': 0,
          'fill-extrusion-opacity': 0.94,
        },
      }
    );
  }

  // Tactical Radar Perimeter Overlay
  styleLayers.push(
    {
      id: 'radar-zone-fill',
      type: 'fill',
      source: 'radar',
      filter: ['==', ['get', 'role'], 'zone'],
      layout: { visibility: showRadar ? 'visible' : 'none' },
      paint: { 'fill-color': p.radarFill },
    },
    {
      id: 'radar-zone-rings',
      type: 'line',
      source: 'radar',
      filter: ['in', ['get', 'role'], ['literal', ['inner-ring', 'outer-ring']]],
      layout: { visibility: showRadar ? 'visible' : 'none' },
      paint: {
        'line-color': p.radarStroke,
        'line-width': 1.5,
        'line-dasharray': [4, 3],
      },
    },
    // Ground-locked tactical pin layers (rendered directly in WebGL for 0px drift in 2D & 3D)
    {
      id: 'pins-custom-ring',
      type: 'circle',
      source: 'pins',
      filter: ['==', ['get', 'type'], 'custom'],
      layout: { visibility: layers.overlays ? 'visible' : 'none' },
      paint: {
        'circle-radius': 10,
        'circle-color': 'rgba(232, 168, 87, 0.16)',
        'circle-stroke-width': 1.5,
        'circle-stroke-color': '#E8A857',
        'circle-pitch-alignment': 'map',
      },
    },
    {
      id: 'pins-icons',
      type: 'symbol',
      source: 'pins',
      layout: {
        visibility: layers.overlays ? 'visible' : 'none',
        'icon-image': ['get', 'icon'],
        'icon-anchor': 'center',
        'icon-allow-overlap': true,
        'icon-ignore-placement': true,
        'icon-pitch-alignment': 'viewport',
        'icon-rotation-alignment': 'viewport',
      },
    },
    {
      id: 'pins-labels',
      type: 'symbol',
      source: 'pins',
      filter: ['!=', ['get', 'type'], 'custom'],
      layout: {
        visibility: layers.overlays ? 'visible' : 'none',
        'icon-image': ['get', 'labelIcon'],
        'icon-anchor': 'left',
        'icon-offset': [12, 0],
        'icon-allow-overlap': false,
        'icon-padding': 2,
        'icon-pitch-alignment': 'viewport',
        'icon-rotation-alignment': 'viewport',
      },
    },
    {
      id: 'pins-custom-label',
      type: 'symbol',
      source: 'pins',
      filter: ['==', ['get', 'type'], 'custom'],
      layout: {
        visibility: layers.overlays ? 'visible' : 'none',
        'icon-image': ['get', 'labelIcon'],
        'icon-anchor': 'left',
        'icon-offset': [13, 0],
        'icon-allow-overlap': true,
        'icon-ignore-placement': true,
        'icon-pitch-alignment': 'viewport',
        'icon-rotation-alignment': 'viewport',
      },
    }
  );

  return {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources,
    layers: styleLayers,
    // Fixed world-space directional sun light (anchor: 'map') so colors never flip when rotating!
    light: {
      anchor: 'map',
      color: isDark ? '#F5EFDA' : '#FFFDF5',
      intensity: 0.62,
      position: [1.45, sunAzimuth, 36],
    },
  };
}

function createPinIconImageData(markerType: StrataMarkerType): ImageData {
  // 2x Retina sprite (22x22 logical px, strictly centered at 22,22)
  const size = 44;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.save();
  ctx.translate(cx, cy);

  const isDiamond = markerType === 'airport' || markerType === 'custom';
  if (isDiamond) {
    ctx.rotate(Math.PI / 4);
  }

  const side =
    markerType === 'airport' || markerType === 'custom'
      ? 24
      : markerType === 'transit'
        ? 22
        : 20;
  const half = side / 2;

  if (markerType === 'airport') {
    ctx.fillStyle = '#4BB5B0';
    ctx.strokeStyle = '#1C1B18';
    ctx.lineWidth = 2.6;
  } else if (markerType === 'transit') {
    ctx.fillStyle = '#E8A857';
    ctx.strokeStyle = '#1C1B18';
    ctx.lineWidth = 2.6;
  } else if (markerType === 'education') {
    ctx.fillStyle = '#8DB580';
    ctx.strokeStyle = '#1C1B18';
    ctx.lineWidth = 2.4;
  } else if (markerType === 'supermarket') {
    ctx.fillStyle = '#D46249';
    ctx.strokeStyle = '#1C1B18';
    ctx.lineWidth = 2.4;
  } else if (markerType === 'corporate') {
    ctx.fillStyle = '#DAD4BB';
    ctx.strokeStyle = '#1C1B18';
    ctx.lineWidth = 2.4;
  } else if (markerType === 'industrial') {
    ctx.fillStyle = '#C46D39';
    ctx.strokeStyle = '#1C1B18';
    ctx.lineWidth = 2.4;
  } else if (markerType === 'civic') {
    ctx.fillStyle = '#C44A39';
    ctx.strokeStyle = '#DAD4BB';
    ctx.lineWidth = 2.4;
  } else {
    ctx.fillStyle = 'rgba(28, 27, 24, 0.92)';
    ctx.strokeStyle = '#E8A857';
    ctx.lineWidth = 3.2;
  }

  ctx.fillRect(-half, -half, side, side);
  ctx.strokeRect(-half, -half, side, side);

  // Inner exact-center emblem
  if (markerType === 'custom') {
    ctx.fillStyle = '#E8A857';
    ctx.fillRect(-3, -3, 6, 6);
  } else if (markerType === 'airport') {
    ctx.fillStyle = '#1C1B18';
    ctx.fillRect(-3, -3, 6, 6);
  } else if (markerType === 'transit') {
    ctx.fillStyle = '#1C1B18';
    ctx.fillRect(-5, -3.5, 10, 2.2);
    ctx.fillRect(-5, 1.3, 10, 2.2);
  } else if (markerType === 'civic') {
    ctx.fillStyle = '#FFFDF5';
    ctx.fillRect(-5, -1.4, 10, 2.8);
    ctx.fillRect(-1.4, -5, 2.8, 10);
  } else if (markerType === 'supermarket') {
    ctx.fillStyle = '#1C1B18';
    ctx.fillRect(-4.5, -4.5, 3.5, 3.5);
    ctx.fillRect(1, -4.5, 3.5, 3.5);
    ctx.fillRect(-4.5, 1, 3.5, 3.5);
    ctx.fillRect(1, 1, 3.5, 3.5);
  } else if (markerType === 'industrial') {
    ctx.fillStyle = '#1C1B18';
    ctx.fillRect(-5, 0, 10, 4.5);
    ctx.fillRect(-5, -4, 3, 4);
    ctx.fillRect(0, -4, 3, 4);
  } else if (markerType === 'education') {
    ctx.fillStyle = '#1C1B18';
    ctx.fillRect(-4.5, -2.5, 9, 5);
  } else if (markerType === 'corporate') {
    ctx.fillStyle = '#1C1B18';
    ctx.fillRect(-2.5, -4.5, 5, 9);
  }

  ctx.restore();
  return ctx.getImageData(0, 0, size, size);
}

function createLabelTagImageData(text: string, isCustom: boolean): ImageData {
  const font = '600 20px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d')!;
  mCtx.font = font;
  const textWidth = Math.ceil(mCtx.measureText(text).width);

  const padX = 12;
  const width = Math.max(40, textWidth + padX * 2);
  const height = 34;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = 'rgba(28, 27, 24, 0.92)';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = isCustom ? '#E8A857' : 'rgba(168, 162, 138, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, width - 2, height - 2);

  ctx.font = font;
  ctx.fillStyle = isCustom ? '#F7E7C6' : '#DAD4BB';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, padX, height / 2 + 1);

  return ctx.getImageData(0, 0, width, height);
}

const ALL_PIN_TYPES: StrataMarkerType[] = [
  'airport',
  'transit',
  'education',
  'supermarket',
  'corporate',
  'industrial',
  'civic',
  'custom',
];

function isMapStyleReady(map: MapLibreMap): boolean {
  const internalStyle = (map as unknown as { style?: { _loaded?: boolean } }).style;
  return Boolean(internalStyle && internalStyle._loaded);
}

function ensurePinSprites(map: MapLibreMap, markers: StrataMapMarker[]) {
  if (!isMapStyleReady(map)) return;
  for (const t of ALL_PIN_TYPES) {
    const iconId = `pin-${t}`;
    if (!map.hasImage(iconId)) {
      map.addImage(iconId, createPinIconImageData(t), { pixelRatio: 2 });
    }
  }
  for (const m of markers) {
    const labelId = `label-${m.id}`;
    if (!map.hasImage(labelId)) {
      map.addImage(labelId, createLabelTagImageData(m.label, m.type === 'custom'), {
        pixelRatio: 2,
      });
    }
  }
}

export function StrataTacticalMap({
  mode,
  dataSource,
  preset,
  layers,
  selectedCategory,
  customMarker,
  placingMarker,
  sunAzimuth = 315,
  onPlaceCustomMarker,
  onCameraChange,
  onPoiCountsChange,
  onSelectPoi,
  onMapReady,
  onFallbackSuggest,
}: StrataTacticalMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<MapLibreMap | null>(null);
  const placingRef = useRef(placingMarker);
  const onPlaceRef = useRef(onPlaceCustomMarker);
  const onCameraRef = useRef(onCameraChange);
  const onPoiCountsRef = useRef(onPoiCountsChange);
  const onSelectPoiRef = useRef(onSelectPoi);
  const dataSourceRef = useRef(dataSource);
  const selectedCategoryRef = useRef(selectedCategory);
  const overlaysRef = useRef(layers.overlays);

  placingRef.current = placingMarker;
  onPlaceRef.current = onPlaceCustomMarker;
  onCameraRef.current = onCameraChange;
  onPoiCountsRef.current = onPoiCountsChange;
  onSelectPoiRef.current = onSelectPoi;
  dataSourceRef.current = dataSource;
  selectedCategoryRef.current = selectedCategory;
  overlaysRef.current = layers.overlays;

  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
  const [tileNotice, setTileNotice] = useState<string | null>(null);
  const [bearingDeg, setBearingDeg] = useState<number>(preset.bearing);
  const [aeroTiles, setAeroTiles] = useState<string[] | null>(() => cachedOpenFreeMapTiles);

  // Fetch OpenFreeMap tile template once so aerodrome_label renders cleanly even at z14-20
  useEffect(() => {
    if (aeroTiles) return;
    let active = true;
    fetchOpenFreeMapTiles().then((tiles) => {
      if (active && tiles) setAeroTiles(tiles);
    });
    return () => {
      active = false;
    };
  }, [aeroTiles]);

  // Sync with Parchment / Obsidian root theme toggle
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // In osm-live mode, real landmarks come from OpenFreeMap POI layers and pins holds Custom Marker;
  // in offline procedural mode, pins renders preset landmarks + Custom Marker.
  const activeMarkers = useMemo<StrataMapMarker[]>(() => {
    if (!layers.overlays) return [];
    const base =
      dataSource === 'procedural'
        ? selectedCategory === 'all'
          ? preset.markers
          : preset.markers.filter((m) => m.type === selectedCategory)
        : [];
    if (!customMarker) return base;
    return [
      ...base,
      {
        id: 'custom-pin',
        type: 'custom',
        label: 'Custom Marker',
        lng: customMarker.lng,
        lat: customMarker.lat,
      },
    ];
  }, [dataSource, preset.markers, selectedCategory, customMarker, layers.overlays]);

  const pinsGeoJSON = useMemo(() => buildPinsGeoJSON(activeMarkers), [activeMarkers]);
  const activeMarkersRef = useRef(activeMarkers);
  const pinsGeoJSONRef = useRef(pinsGeoJSON);
  activeMarkersRef.current = activeMarkers;
  pinsGeoJSONRef.current = pinsGeoJSON;

  const initialStyle = useMemo(
    () =>
      buildMapStyle({
        mode,
        dataSource,
        preset,
        layers,
        selectedCategory,
        isDark,
        sunAzimuth,
        pinsData: pinsGeoJSON,
        aeroTiles,
      }),
    // Only used for first mount; subsequent updates run through setStyle/update effects
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const hasMountedStyleRef = useRef(false);
  const hasMountedModeRef = useRef(false);
  const prevPresetIdRef = useRef(preset.id);
  const terrainConfigRef = useRef<{ source: string; exaggeration: number } | null>(
    dataSource === 'osm-live' && layers.terrain && mode !== 'standard'
      ? { source: 'dem', exaggeration: mode === 'topographic' ? 1.45 : 1.25 }
      : null
  );

  terrainConfigRef.current =
    dataSource === 'osm-live' && layers.terrain && mode !== 'standard'
      ? { source: 'dem', exaggeration: mode === 'topographic' ? 1.45 : 1.25 }
      : null;

  const syncTerrain = (map: MapLibreMap) => {
    if (!isMapStyleReady(map)) return;
    const desired = terrainConfigRef.current;
    if (!desired) {
      if (map.getTerrain()) map.setTerrain(null);
      return;
    }
    if (map.getSource('dem') && map.isSourceLoaded('dem')) {
      const current = map.getTerrain();
      if (
        !current ||
        current.exaggeration !== desired.exaggeration ||
        current.source !== desired.source
      ) {
        map.setTerrain(desired);
      }
    }
  };

  const applyOsmPoiVisibility = (map: MapLibreMap) => {
    if (!isMapStyleReady(map) || dataSourceRef.current !== 'osm-live') return;
    for (const entry of OSM_POI_LAYER_MAP) {
      if (!map.getLayer(entry.layerId)) continue;
      const vis =
        overlaysRef.current &&
        (selectedCategoryRef.current === 'all' || selectedCategoryRef.current === entry.category)
          ? 'visible'
          : 'none';
      map.setLayoutProperty(entry.layerId, 'visibility', vis);
    }
  };

  const emitPoiCounts = (map: MapLibreMap) => {
    if (!onPoiCountsRef.current) return;
    if (dataSourceRef.current !== 'osm-live') {
      const counts: Record<string, number> = {
        all: preset.markers.length,
        airport: 0,
        transit: 0,
        education: 0,
        supermarket: 0,
        corporate: 0,
        industrial: 0,
        civic: 0,
      };
      for (const m of preset.markers) counts[m.type] = (counts[m.type] ?? 0) + 1;
      onPoiCountsRef.current(counts);
      return;
    }

    const counts: Record<string, number> = {
      all: 0,
      airport: 0,
      transit: 0,
      education: 0,
      supermarket: 0,
      corporate: 0,
      industrial: 0,
      civic: 0,
    };
    const seen = new Set<string>();
    for (const entry of OSM_POI_LAYER_MAP) {
      if (!map.getLayer(entry.layerId)) continue;
      const features = map.queryRenderedFeatures({ layers: [entry.layerId] });
      for (const f of features) {
        const name = String(f.properties?.['name:en'] || f.properties?.name || entry.category);
        const coords =
          f.geometry.type === 'Point'
            ? `${f.geometry.coordinates[0].toFixed(4)},${f.geometry.coordinates[1].toFixed(4)}`
            : String(f.id ?? name);
        const key = `${entry.category}:${name}:${coords}`;
        if (seen.has(key)) continue;
        seen.add(key);
        counts[entry.category] += 1;
        counts.all += 1;
      }
    }
    onPoiCountsRef.current(counts);
  };

  // Initialize MapLibre GL JS once
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = new maplibregl.Map({
      container: el,
      style: initialStyle,
      center: preset.center,
      zoom: preset.zoom,
      pitch: preset.pitch,
      bearing: preset.bearing,
      minZoom: 2,
      maxZoom: 20,
      maxPitch: 85,
      dragPan: true,
      dragRotate: true,
      scrollZoom: true,
      touchZoomRotate: true,
      touchPitch: true,
      doubleClickZoom: true,
      keyboard: true,
      attributionControl: false,
    });

    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

    const emitCamera = () => {
      const c = map.getCenter();
      const b = map.getBearing();
      setBearingDeg(b);
      onCameraRef.current?.({
        lng: c.lng,
        lat: c.lat,
        zoom: map.getZoom(),
        bearing: b,
        pitch: map.getPitch(),
      });
    };

    // Synchronously generate any missing pin/label sprite on demand
    map.on('styleimagemissing', (e) => {
      if (!isMapStyleReady(map)) return;
      const id = e.id;
      if (id.startsWith('pin-')) {
        const markerType = id.slice(4) as StrataMarkerType;
        if (!map.hasImage(id)) {
          map.addImage(id, createPinIconImageData(markerType), { pixelRatio: 2 });
        }
      } else if (id.startsWith('label-')) {
        const markerId = id.slice(6);
        const match = activeMarkersRef.current.find((m) => m.id === markerId);
        if (match && !map.hasImage(id)) {
          map.addImage(id, createLabelTagImageData(match.label, match.type === 'custom'), {
            pixelRatio: 2,
          });
        }
      }
    });

    map.on('move', emitCamera);
    map.on('idle', () => {
      if (isMapStyleReady(map)) emitPoiCounts(map);
    });
    map.on('style.load', () => {
      ensurePinSprites(map, activeMarkersRef.current);
      const pinsSrc = map.getSource('pins') as GeoJSONSource | undefined;
      if (pinsSrc) {
        pinsSrc.setData(pinsGeoJSONRef.current);
      }
      applyOsmPoiVisibility(map);
      syncTerrain(map);
      emitPoiCounts(map);
    });
    map.on('load', () => {
      ensurePinSprites(map, activeMarkersRef.current);
      emitCamera();
      syncTerrain(map);
      emitPoiCounts(map);
      onMapReady?.(map);
    });

    map.on('sourcedata', (e) => {
      if (!isMapStyleReady(map)) return;
      if (e.sourceId === 'dem' && e.isSourceLoaded) {
        syncTerrain(map);
      }
      if (e.sourceId === 'openfreemap' && e.isSourceLoaded) {
        emitPoiCounts(map);
      }
    });

    map.on('click', (e: MapMouseEvent) => {
      if (placingRef.current && onPlaceRef.current) {
        strataAudio.playSelect();
        onPlaceRef.current({
          lng: Number(e.lngLat.lng.toFixed(6)),
          lat: Number(e.lngLat.lat.toFixed(6)),
        });
        return;
      }

      if (onSelectPoiRef.current) {
        const activeLayerIds = OSM_POI_LAYER_MAP.map((l) => l.layerId).filter((id) =>
          Boolean(map.getLayer(id))
        );
        if (activeLayerIds.length > 0) {
          const hits = map.queryRenderedFeatures(e.point, { layers: activeLayerIds });
          if (hits.length > 0) {
            const top = hits[0];
            const meta = OSM_POI_LAYER_MAP.find((l) => l.layerId === top.layer.id);
            const rawName = String(
              top.properties?.['name:en'] || top.properties?.name || meta?.categoryLabel || 'Landmark'
            );
            const iata = top.properties?.iata ? ` (${top.properties.iata})` : '';
            strataAudio.playHover();
            onSelectPoiRef.current({
              name: `${rawName}${iata}`,
              category: meta?.categoryLabel ?? 'Key Place',
              lng: Number(e.lngLat.lng.toFixed(5)),
              lat: Number(e.lngLat.lat.toFixed(5)),
            });
            return;
          }
        }
        onSelectPoiRef.current(null);
      }
    });

    let errorCount = 0;
    map.on('error', (evt) => {
      const sourceId = (evt as { sourceId?: string }).sourceId;
      if (sourceId === 'openfreemap' || sourceId === 'dem' || sourceId === 'dem-hillshade') {
        errorCount += 1;
        if (errorCount >= 4) {
          setTileNotice(
            'External map/DEM tiles unreachable in this network. Switch to Procedural GeoJSON for offline 3D terrain.'
          );
        }
      }
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update MapLibre style whenever mode, dataSource, preset, layers, dark mode, aeroTiles, or sun azimuth changes
  useEffect(() => {
    if (!hasMountedStyleRef.current) {
      hasMountedStyleRef.current = true;
      return;
    }
    const map = mapInstanceRef.current;
    if (!map) return;
    setTileNotice(null);
    const nextStyle = buildMapStyle({
      mode,
      dataSource,
      preset,
      layers,
      selectedCategory: selectedCategoryRef.current,
      isDark,
      sunAzimuth,
      pinsData: pinsGeoJSONRef.current,
      aeroTiles,
    });
    map.setStyle(nextStyle, { diff: false });
  }, [mode, dataSource, preset, layers, isDark, sunAzimuth, aeroTiles]);

  // Filter live OSM POI layers instantaneously via setLayoutProperty (zero tile reload)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !isMapStyleReady(map)) return;
    applyOsmPoiVisibility(map);
    emitPoiCounts(map);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, layers.overlays, dataSource]);

  // Update WebGL pins GeoJSON source cleanly whenever category filter or custom marker changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !isMapStyleReady(map)) return;
    ensurePinSprites(map, activeMarkers);
    const src = map.getSource('pins') as GeoJSONSource | undefined;
    if (src) {
      src.setData(pinsGeoJSON);
    }
  }, [activeMarkers, pinsGeoJSON]);

  // Smooth camera transitions when changing visual mode
  useEffect(() => {
    if (!hasMountedModeRef.current) {
      hasMountedModeRef.current = true;
      return;
    }
    const map = mapInstanceRef.current;
    if (!map) return;
    const targetPitch =
      mode === 'standard' ? 0 : mode === 'topographic' ? 34 : mode === 'tactical' ? 54 : 60;
    map.easeTo({ pitch: targetPitch, duration: 380 });
  }, [mode]);

  // Fly to preset location when preset changes
  useEffect(() => {
    if (prevPresetIdRef.current === preset.id) return;
    prevPresetIdRef.current = preset.id;
    const map = mapInstanceRef.current;
    if (!map) return;
    const targetPitch =
      mode === 'standard' ? 0 : mode === 'topographic' ? 34 : mode === 'tactical' ? 54 : preset.pitch;
    map.flyTo({
      center: preset.center,
      zoom: preset.zoom,
      bearing: preset.bearing,
      pitch: targetPitch,
      duration: 650,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset.id]);

  // Explicit Keyboard Arrow Navigation + Zoom + Rotation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const panStep = e.shiftKey ? 180 : 80;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (e.altKey) {
        map.easeTo({ pitch: Math.min(82, map.getPitch() + 8), duration: 120 });
      } else {
        map.panBy([0, -panStep], { duration: 120 });
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (e.altKey) {
        map.easeTo({ pitch: Math.max(0, map.getPitch() - 8), duration: 120 });
      } else {
        map.panBy([0, panStep], { duration: 120 });
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (e.altKey) {
        map.easeTo({ bearing: map.getBearing() - 15, duration: 120 });
      } else {
        map.panBy([-panStep, 0], { duration: 120 });
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (e.altKey) {
        map.easeTo({ bearing: map.getBearing() + 15, duration: 120 });
      } else {
        map.panBy([panStep, 0], { duration: 120 });
      }
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      map.zoomIn({ duration: 160 });
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      map.zoomOut({ duration: 160 });
    }
  };

  // Fixed world sun arrow rotated relative to camera bearing so user always knows which way light shines
  const relativeSunDeg = sunAzimuth - bearingDeg;

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive Tactical Map Viewport — use mouse, touch, or arrow keys to move"
      className={`relative border border-[var(--strata-border-strong)] bg-[var(--strata-bg-elevated)] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--strata-ink)] ${
        placingMarker
          ? '[&_.maplibregl-canvas]:!cursor-crosshair [&_.maplibregl-canvas-container]:!cursor-crosshair'
          : ''
      }`}
    >
      <div ref={containerRef} className="w-full h-[430px]" />

      {/* Top-Right Compact Compass + Fixed Sun Direction Indicator */}
      <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-2">
        <div className="px-2.5 py-1.5 border border-[var(--strata-border-strong)] bg-[var(--strata-bg-panel)]/92 text-[11px] font-mono tabular-nums text-[var(--strata-ink)] flex items-center gap-2">
          <span
            className="inline-block w-3 h-3 border border-[var(--strata-ink)] relative"
            style={{ transform: `rotate(${-bearingDeg}deg)` }}
            title="True North"
          >
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1.5 bg-[var(--strata-danger)]" />
          </span>
          <span>N {Math.round(((bearingDeg % 360) + 360) % 360)}°</span>
        </div>

        <div className="px-2.5 py-1.5 border border-[var(--strata-border-strong)] bg-[var(--strata-bg-panel)]/92 text-[11px] font-mono tabular-nums text-[var(--strata-ink)] flex items-center gap-1.5">
          <span
            className="inline-block text-xs leading-none"
            style={{ transform: `rotate(${relativeSunDeg}deg)` }}
            aria-hidden="true"
          >
            ↓
          </span>
          <span>Sun Locked NW {sunAzimuth}°</span>
        </div>
      </div>

      {/* Placement Mode Prompt */}
      {placingMarker && (
        <div className="absolute top-3 left-3 px-3 py-1.5 bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)] text-xs font-medium border border-[var(--strata-border-strong)]">
          Click anywhere on map terrain to place Custom Marker
        </div>
      )}

      {/* Fallback Notice if external tiles are blocked */}
      {tileNotice && dataSource === 'osm-live' && (
        <div className="absolute bottom-9 left-3 right-3 sm:right-auto max-w-md px-3 py-2 bg-[var(--strata-bg-panel)]/95 border border-[var(--strata-border-strong)] text-xs text-[var(--strata-ink)] flex items-center justify-between gap-3">
          <span>{tileNotice}</span>
          {onFallbackSuggest && (
            <button
              type="button"
              onClick={onFallbackSuggest}
              className="px-2.5 py-1 bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)] font-medium whitespace-nowrap cursor-pointer"
            >
              Use Procedural
            </button>
          )}
        </div>
      )}
    </div>
  );
}
