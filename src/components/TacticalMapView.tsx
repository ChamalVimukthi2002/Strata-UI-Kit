import React, { useMemo, useRef, useState } from 'react';
import type { Map as MapLibreMap } from 'maplibre-gl';
import {
  Compass,
  Layers,
  MapPin,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { StrataButton, StrataMenuList, StrataTabs } from '../kit/StrataPrimitives';
import { strataAudio } from '../kit/strataAudio';
import {
  ICON_CATEGORIES,
  MAP_PRESETS,
  type StrataLayerVisibility,
  type StrataMapDataSource,
  type StrataMapMode,
} from '../kit/strataMapData';
import {
  StrataTacticalMap,
  type CameraSnapshot,
  type InspectedPoiInfo,
} from '../kit/StrataTacticalMap';

const MODE_TABS: Array<{ id: StrataMapMode; label: string }> = [
  { id: 'isometric', label: 'Isometric' },
  { id: 'topographic', label: 'Topographic' },
  { id: 'tactical', label: 'Tactical' },
  { id: 'standard', label: 'Standard' },
];

export function TacticalMapView() {
  const mapRef = useRef<MapLibreMap | null>(null);

  const [mode, setMode] = useState<StrataMapMode>('isometric');
  const [dataSource, setDataSource] = useState<StrataMapDataSource>('osm-live');
  const [presetId, setPresetId] = useState<string>(MAP_PRESETS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [placingMarker, setPlacingMarker] = useState(false);

  const preset = MAP_PRESETS.find((p) => p.id === presetId) ?? MAP_PRESETS[0];

  const [customMarker, setCustomMarker] = useState<{ lng: number; lat: number } | null>({
    lng: Number((preset.center[0] + 0.0022).toFixed(5)),
    lat: Number((preset.center[1] - 0.0014).toFixed(5)),
  });

  const [layers, setLayers] = useState<StrataLayerVisibility>({
    terrain: true,
    contours: true,
    buildings: true,
    roads: true,
    overlays: true,
  });

  const [camera, setCamera] = useState<CameraSnapshot>({
    lng: preset.center[0],
    lat: preset.center[1],
    zoom: preset.zoom,
    bearing: preset.bearing,
    pitch: preset.pitch,
  });

  const [poiCounts, setPoiCounts] = useState<Record<string, number>>({});
  const [inspectedPoi, setInspectedPoi] = useState<InspectedPoiInfo | null>(null);

  const categoryItems = useMemo(
    () =>
      ICON_CATEGORIES.map((cat) => ({
        ...cat,
        meta:
          poiCounts[cat.id] !== undefined
            ? String(poiCounts[cat.id])
            : dataSource === 'osm-live'
              ? '·'
              : '0',
      })),
    [poiCounts, dataSource]
  );

  const handlePoiCountsChange = (counts: Record<string, number>) => {
    setPoiCounts((prev) => {
      if (selectedCategory === 'all') return counts;
      return {
        ...prev,
        [selectedCategory]: counts[selectedCategory] ?? 0,
      };
    });
  };

  const toggleLayer = (key: keyof StrataLayerVisibility) => {
    strataAudio.playSelect();
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePresetChange = (nextId: string) => {
    const nextPreset = MAP_PRESETS.find((p) => p.id === nextId) ?? MAP_PRESETS[0];
    strataAudio.playSelect();
    setPresetId(nextPreset.id);
    setInspectedPoi(null);
    setPoiCounts({});
    setCustomMarker({
      lng: Number((nextPreset.center[0] + 0.0022).toFixed(5)),
      lat: Number((nextPreset.center[1] - 0.0014).toFixed(5)),
    });
  };

  const rotateBy = (deltaDeg: number) => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ bearing: map.getBearing() + deltaDeg, duration: 220 });
  };

  const zoomBy = (delta: number) => {
    const map = mapRef.current;
    if (!map) return;
    const next = Math.max(2, Math.min(20, map.getZoom() + delta));
    map.easeTo({ zoom: next, duration: 200 });
  };

  const togglePitch = () => {
    const map = mapRef.current;
    if (!map) return;
    const nextPitch = map.getPitch() > 25 ? 0 : 60;
    map.easeTo({ pitch: nextPitch, duration: 260 });
  };

  const resetView = () => {
    const map = mapRef.current;
    if (!map) return;
    const targetPitch =
      mode === 'standard' ? 0 : mode === 'topographic' ? 34 : mode === 'tactical' ? 54 : preset.pitch;
    map.flyTo({
      center: preset.center,
      zoom: preset.zoom,
      bearing: preset.bearing,
      pitch: targetPitch,
      duration: 500,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top Toolbar: Visual Mode + Data Source + Region Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--strata-border)]">
        <StrataTabs
          tabs={MODE_TABS}
          activeTab={mode}
          onChange={(id) => setMode(id as StrataMapMode)}
        />

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] p-0.5">
            <button
              type="button"
              onClick={() => {
                strataAudio.playSelect();
                setDataSource('osm-live');
              }}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                dataSource === 'osm-live'
                  ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]'
                  : 'text-[var(--strata-ink)] hover:bg-[var(--strata-bg-hover)]'
              }`}
            >
              OpenStreetMap + DEM
            </button>
            <button
              type="button"
              onClick={() => {
                strataAudio.playSelect();
                setDataSource('procedural');
              }}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                dataSource === 'procedural'
                  ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]'
                  : 'text-[var(--strata-ink)] hover:bg-[var(--strata-bg-hover)]'
              }`}
            >
              Procedural GeoJSON
            </button>
          </div>

          <select
            aria-label="Select Sector Location"
            value={presetId}
            onChange={(e) => handlePresetChange(e.target.value)}
            className="min-h-[36px] px-3 py-1.5 text-xs font-medium border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] text-[var(--strata-ink)] focus:outline-none focus:border-[var(--strata-border-strong)] cursor-pointer"
          >
            {MAP_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Split: Left Filter/Layer Stack + Right MapLibre Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-[var(--strata-ink-muted)]">
            <span>Key Places Filter</span>
            <span className="font-mono tabular-nums">{preset.region}</span>
          </div>

          <StrataMenuList
            items={categoryItems}
            activeId={selectedCategory}
            onSelect={setSelectedCategory}
            ariaLabel="Key Place Categories"
          />

          {/* Independent Layer Stack Visibility Controls */}
          <div className="border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] p-3 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--strata-ink)]">
              <Layers className="w-3.5 h-3.5" />
              <span>Render Layer Stack</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['terrain', 'DEM Terrain'],
                  ['contours', 'Contours'],
                  ['buildings', '3D Buildings'],
                  ['roads', 'Roads'],
                  ['overlays', 'Place Markers'],
                ] as Array<[keyof StrataLayerVisibility, string]>
              ).map(([key, label]) => {
                const active = layers[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleLayer(key)}
                    className={`px-2.5 py-1.5 text-[11px] font-medium text-left border transition-colors cursor-pointer flex items-center justify-between ${
                      active
                        ? 'border-[var(--strata-border-strong)] bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]'
                        : 'border-[var(--strata-border)] bg-[var(--strata-bg-panel)] text-[var(--strata-ink-muted)]'
                    }`}
                  >
                    <span className="truncate">{label}</span>
                    <span className="font-mono text-[10px]">{active ? 'ON' : 'OFF'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Coordinate & Camera Readout */}
          <div className="mt-auto pt-3 border-t border-[var(--strata-border)] flex flex-col gap-1.5 text-xs text-[var(--strata-ink-muted)]">
            {inspectedPoi && (
              <div className="flex justify-between gap-2 text-[var(--strata-ink)] font-medium">
                <span className="truncate">{inspectedPoi.category}</span>
                <span className="font-mono truncate">{inspectedPoi.name}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Center</span>
              <span className="font-mono tabular-nums">
                {camera.lat.toFixed(4)}°, {camera.lng.toFixed(4)}°
              </span>
            </div>
            <div className="flex justify-between">
              <span>Zoom / Bearing / Pitch</span>
              <span className="font-mono tabular-nums">
                Z{camera.zoom.toFixed(1)} · {Math.round(((camera.bearing % 360) + 360) % 360)}° · {Math.round(camera.pitch)}°
              </span>
            </div>
            <div className="flex justify-between">
              <span>Custom Marker</span>
              <span className="font-mono tabular-nums">
                {customMarker ? `${customMarker.lat.toFixed(4)}, ${customMarker.lng.toFixed(4)}` : 'None'}
              </span>
            </div>
          </div>
        </div>

        {/* Right MapLibre GL JS 3D Terrain & Building Viewport */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          <StrataTacticalMap
            mode={mode}
            dataSource={dataSource}
            preset={preset}
            layers={layers}
            selectedCategory={selectedCategory}
            customMarker={customMarker}
            placingMarker={placingMarker}
            sunAzimuth={315}
            onMapReady={(map) => {
              mapRef.current = map;
            }}
            onCameraChange={setCamera}
            onPoiCountsChange={handlePoiCountsChange}
            onSelectPoi={setInspectedPoi}
            onPlaceCustomMarker={(lngLat) => {
              setCustomMarker(lngLat);
              setPlacingMarker(false);
            }}
            onFallbackSuggest={() => setDataSource('procedural')}
          />

          {/* Map Controls Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <StrataButton size="sm" onClick={() => rotateBy(-22.5)}>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Rotate Left</span>
              </StrataButton>
              <StrataButton size="sm" onClick={() => rotateBy(22.5)}>
                <RotateCw className="w-3.5 h-3.5" />
                <span>Rotate Right</span>
              </StrataButton>
              <StrataButton size="sm" onClick={togglePitch}>
                <span>{camera.pitch > 25 ? '2D Top View' : '3D Tilt'}</span>
              </StrataButton>
              <StrataButton size="sm" onClick={() => zoomBy(1.1)}>
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom In</span>
              </StrataButton>
              <StrataButton size="sm" onClick={() => zoomBy(-1.1)}>
                <ZoomOut className="w-3.5 h-3.5" />
                <span>Zoom Out</span>
              </StrataButton>
            </div>
            <div className="flex items-center gap-2">
              <StrataButton
                size="sm"
                variant={placingMarker ? 'primary' : 'secondary'}
                onClick={() => setPlacingMarker((v) => !v)}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{placingMarker ? 'Cancel Marker' : 'Place Marker'}</span>
              </StrataButton>
              <StrataButton size="sm" onClick={resetView}>
                <Compass className="w-3.5 h-3.5" />
                <span>Reset View</span>
              </StrataButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
