import type { ZipEntryInput } from '../utils/zipBuilder';

export interface BundleTargetFile {
  id: string;
  target: 'css' | 'react' | 'qt' | 'gtk4' | 'godot' | 'imgui';
  filename: string;
  zipPath: string;
  language: string;
  summary: string;
  content: string;
}

export const BUNDLE_FILES: BundleTargetFile[] = [
  {
    id: 'tokens-css',
    target: 'css',
    filename: 'strata-tokens.css',
    zipPath: 'tokens/strata-tokens.css',
    language: 'css',
    summary: 'Complete CSS custom properties for Parchment (light) and Obsidian (dark) modes plus compositor ink-sweep utilities.',
    content: `/* Strata UI Kit — Core Design Tokens (Web / Electron / Tauri / CSS) */
:root {
  --strata-bg: #DAD4BB;
  --strata-bg-elevated: #D1CBAF;
  --strata-bg-panel: #E1DBC4;
  --strata-bg-hover: #C8C2A5;
  --strata-ink: #4E4B42;
  --strata-ink-muted: #726D5E;
  --strata-ink-inverse: #DAD4BB;
  --strata-accent-fill: #4E4B42;
  --strata-border: #A8A28A;
  --strata-border-strong: #4E4B42;
  --strata-danger: #C44A39;
  --strata-warning: #A67C37;
  --strata-nominal: #5C6F50;
  --strata-highlight: #B89F5D;

  --strata-radius: 0px;
  --strata-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --strata-duration-fast: 140ms;
  --strata-duration-panel: 180ms;

  --strata-font-display: 'Archivo', 'Manrope', sans-serif;
  --strata-font-body: 'Manrope', system-ui, sans-serif;
  --strata-font-mono: 'IBM Plex Mono', ui-monospace, monospace;
}

.dark, [data-theme="obsidian"] {
  --strata-bg: #1C1B18;
  --strata-bg-elevated: #24221E;
  --strata-bg-panel: #2B2823;
  --strata-bg-hover: #35322B;
  --strata-ink: #DAD4BB;
  --strata-ink-muted: #9D9783;
  --strata-ink-inverse: #1C1B18;
  --strata-accent-fill: #DAD4BB;
  --strata-border: #3E3B33;
  --strata-border-strong: #DAD4BB;
  --strata-danger: #D96554;
  --strata-warning: #C99C4D;
  --strata-nominal: #7E966E;
  --strata-highlight: #C8B06E;
}

.strata-grid-surface {
  background-color: var(--strata-bg);
  color: var(--strata-ink);
  background-image:
    linear-gradient(to right, rgba(78, 75, 66, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(78, 75, 66, 0.055) 1px, transparent 1px),
    repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(78, 75, 66, 0.025) 3px, rgba(78, 75, 66, 0.025) 4px);
  background-size: 32px 32px, 32px 32px, 100% 4px;
}

.strata-sweep {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}

.strata-sweep::before {
  content: '';
  position: absolute;
  inset: 0;
  background-color: var(--strata-accent-fill);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform var(--strata-duration-fast) var(--strata-ease);
  z-index: -1;
}

.strata-sweep:hover::before,
.strata-sweep:focus-visible::before,
.strata-sweep[data-active="true"]::before {
  transform: scaleX(1);
}

.strata-sweep:hover,
.strata-sweep:focus-visible,
.strata-sweep[data-active="true"] {
  color: var(--strata-ink-inverse);
}
`,
  },
  {
    id: 'tokens-json',
    target: 'css',
    filename: 'strata-tokens.json',
    zipPath: 'tokens/strata-tokens.json',
    language: 'json',
    summary: 'Platform-agnostic W3C-style design tokens JSON for code generators, Figma Tokens, or custom build scripts.',
    content: `{
  "meta": {
    "name": "Strata UI Kit",
    "version": "1.0.0",
    "radius": "0px"
  },
  "themes": {
    "parchment": {
      "bg": "#DAD4BB",
      "bgElevated": "#D1CBAF",
      "bgPanel": "#E1DBC4",
      "bgHover": "#C8C2A5",
      "ink": "#4E4B42",
      "inkMuted": "#726D5E",
      "inkInverse": "#DAD4BB",
      "accentFill": "#4E4B42",
      "border": "#A8A28A",
      "borderStrong": "#4E4B42",
      "danger": "#C44A39",
      "warning": "#A67C37",
      "nominal": "#5C6F50",
      "highlight": "#B89F5D"
    },
    "obsidian": {
      "bg": "#1C1B18",
      "bgElevated": "#24221E",
      "bgPanel": "#2B2823",
      "bgHover": "#35322B",
      "ink": "#DAD4BB",
      "inkMuted": "#9D9783",
      "inkInverse": "#1C1B18",
      "accentFill": "#DAD4BB",
      "border": "#3E3B33",
      "borderStrong": "#DAD4BB",
      "danger": "#D96554",
      "warning": "#C99C4D",
      "nominal": "#7E966E",
      "highlight": "#C8B06E"
    }
  },
  "motion": {
    "easing": [0.16, 1, 0.3, 1],
    "hoverSweepMs": 140,
    "panelRevealMs": 180
  }
}
`,
  },
  {
    id: 'react-kit',
    target: 'react',
    filename: 'strata-ui.tsx',
    zipPath: 'web-react/strata-ui.tsx',
    language: 'tsx',
    summary: 'Drop-in React + TypeScript primitives (Button, QuantityStepper, Cursor, SegmentedBar, BootScreen) styled with Strata CSS variables.',
    content: `import React from 'react';

export interface StrataButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function StrataButton({
  variant = 'secondary',
  className = '',
  children,
  ...props
}: StrataButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)] border border-[var(--strata-border-strong)]'
      : variant === 'danger'
        ? 'strata-sweep bg-[var(--strata-bg-elevated)] text-[var(--strata-danger)] border border-[var(--strata-danger)] [--strata-accent-fill:var(--strata-danger)]'
        : 'strata-sweep bg-[var(--strata-bg-elevated)] text-[var(--strata-ink)] border border-[var(--strata-border)]';

  return (
    <button
      type="button"
      className={\`inline-flex items-center gap-2.5 min-h-[40px] px-4 py-2 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors \${styles} \${className}\`}
      {...props}
    >
      <span className="w-2 h-2 bg-current opacity-70" aria-hidden="true" />
      <span className="inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

export function StrataSegmentedBar({
  label,
  value,
  max = 100,
  segments = 20,
}: {
  label: string;
  value: number;
  max?: number;
  segments?: number;
}) {
  const active = Math.round((Math.max(0, Math.min(value, max)) / max) * segments);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-xs">
        <span className="font-medium text-[var(--strata-ink)]">{label}</span>
        <span className="font-mono tabular-nums text-[var(--strata-ink-muted)]">
          {value} / {max}
        </span>
      </div>
      <div
        className="grid gap-[3px] p-1 border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)]"
        style={{ gridTemplateColumns: \`repeat(\${segments}, minmax(0, 1fr))\` }}
      >
        {Array.from({ length: segments }).map((_, i) => (
          <span
            key={i}
            className={\`h-2.5 \${i < active ? 'bg-[var(--strata-ink)]' : 'bg-[var(--strata-border)] opacity-35'}\`}
          />
        ))}
      </div>
    </div>
  );
}

export function StrataQuantityStepper({
  label = 'Quantity',
  value,
  min = 0,
  max = 99,
  onChange,
}: {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="inline-flex flex-col border border-[var(--strata-border-strong)] bg-[var(--strata-bg-panel)] p-3 min-w-[150px]">
      <div className="text-center text-xs font-medium text-[var(--strata-ink)] pb-1.5">{label}</div>
      <button
        type="button"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="py-1 text-xs font-mono text-[var(--strata-ink)] hover:bg-[var(--strata-bg-hover)] disabled:opacity-30 cursor-pointer"
      >
        ▲
      </button>
      <div className="px-3 py-1.5 bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)] text-center font-mono text-sm font-semibold tabular-nums">
        {value}
      </div>
      <button
        type="button"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="py-1 text-xs font-mono text-[var(--strata-ink)] hover:bg-[var(--strata-bg-hover)] disabled:opacity-30 cursor-pointer"
      >
        ▼
      </button>
    </div>
  );
}

export function StrataCursor({ direction = 'right' }: { direction?: 'right' | 'left' }) {
  return (
    <svg viewBox="0 0 22 12" fill="currentColor" aria-hidden="true" className={\`w-4 h-2.5 \${direction === 'left' ? 'rotate-180' : ''}\`}>
      <circle cx="2.2" cy="3" r="1.35" />
      <circle cx="2.2" cy="9" r="1.35" />
      <path d="M19 6 L5.5 1.6 L8.8 6 L5.5 10.4 Z" />
    </svg>
  );
}

export function StrataBootScreen({
  lines = [
    'Commencing System Check',
    'Memory Unit: Nominal',
    'Initializing Telemetry Log',
    'Core Integrity: Nominal',
    'All Subsystems Nominal',
    'System Ready',
  ],
}: {
  lines?: string[];
}) {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    const id = window.setInterval(() => setCount((c) => (c >= lines.length ? c : c + 1)), 75);
    return () => window.clearInterval(id);
  }, [lines.length]);
  return (
    <div className="bg-[#13120F] text-[#E6E0C8] p-8 font-mono text-sm min-h-[320px] flex flex-col gap-1.5">
      <div className="text-2xl tracking-[0.16em] mb-4">LOADING <span className="text-xs">- BOOTING SYSTEM...</span></div>
      {lines.slice(0, count).map((l, i) => <div key={i}>{l}</div>)}
    </div>
  );
}
`,
  },
  {
    id: 'react-tactical-map',
    target: 'react',
    filename: 'strata-tactical-map.tsx',
    zipPath: 'web-react/strata-tactical-map.tsx',
    language: 'tsx',
    summary: 'Reusable MapLibre GL JS + DEM contour tactical map component with fixed NW world lighting (anchor: map), 3D buildings, hillshading, and mouse/touch/arrow-key controls.',
    content: `import React, { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import mlcontour from 'maplibre-contour';
import 'maplibre-gl/dist/maplibre-gl.css';

maplibregl.setWorkerUrl(maplibreWorkerUrl);

const TERRARIUM_DEM_URL =
  'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png';

export type StrataMapMode = 'isometric' | 'topographic' | 'tactical' | 'standard';

export function StrataTacticalMap({
  center = [11.3928, 47.2692],
  zoom = 14.3,
  mode = 'isometric',
  sunAzimuth = 315,
}: {
  center?: [number, number];
  zoom?: number;
  mode?: StrataMapMode;
  sunAzimuth?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const dem = new mlcontour.DemSource({
      url: TERRARIUM_DEM_URL,
      encoding: 'terrarium',
      maxzoom: 13,
      worker: false,
    });
    dem.setupMaplibre(maplibregl);

    const map = new maplibregl.Map({
      container: ref.current,
      center,
      zoom,
      pitch: mode === 'standard' ? 0 : mode === 'topographic' ? 34 : 60,
      minZoom: 2,
      maxZoom: 20,
      maxPitch: 85,
      touchZoomRotate: true,
      keyboard: true,
      style: {
        version: 8,
        glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
        sources: {
          openfreemap: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
          dem: { type: 'raster-dem', encoding: 'terrarium', tiles: [TERRARIUM_DEM_URL], maxzoom: 13, tileSize: 256, attribution: 'Terrain: Mapzen / AWS Open Data' },
          'dem-hillshade': { type: 'raster-dem', encoding: 'terrarium', tiles: [TERRARIUM_DEM_URL], maxzoom: 13, tileSize: 256 },
          contours: {
            type: 'vector',
            tiles: [dem.contourProtocolUrl({ multiplier: 1, thresholds: { 12: [25, 100], 14: [15, 75] }, elevationKey: 'ele', levelKey: 'level', contourLayer: 'contours' })],
            maxzoom: 16,
          },
        },
        light: { anchor: 'map', color: '#FFFDF5', intensity: 0.62, position: [1.45, sunAzimuth, 36] },
        layers: [
          { id: 'bg', type: 'background', paint: { 'background-color': '#DAD4BB' } },
          { id: 'water', type: 'fill', source: 'openfreemap', 'source-layer': 'water', paint: { 'fill-color': '#93AAA6' } },
          {
            id: 'hillshade',
            type: 'hillshade',
            source: 'dem-hillshade',
            paint: { 'hillshade-exaggeration': 0.5, 'hillshade-shadow-color': '#4E4B42', 'hillshade-illumination-anchor': 'map', 'hillshade-illumination-direction': sunAzimuth },
          },
          {
            id: 'contours',
            type: 'line',
            source: 'contours',
            'source-layer': 'contours',
            paint: { 'line-color': 'rgba(78, 75, 66, 0.45)', 'line-width': ['match', ['get', 'level'], 1, 1.3, 0.7] },
          },
          {
            id: 'roads',
            type: 'line',
            source: 'openfreemap',
            'source-layer': 'transportation',
            paint: { 'line-color': '#6F6A5B', 'line-width': 2 },
          },
          {
            id: 'buildings-3d',
            type: 'fill-extrusion',
            source: 'openfreemap',
            'source-layer': 'building',
            minzoom: 12,
            paint: {
              'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 6], 0, '#B8B198', 24, '#9B947C', 85, '#7D7661'],
              'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 6],
              'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
            },
          },
          {
            id: 'key-places',
            type: 'symbol',
            source: 'openfreemap',
            'source-layer': 'poi',
            minzoom: 11.5,
            filter: [
              'all',
              ['has', 'name'],
              [
                'any',
                ['==', ['get', 'class'], 'airport'],
                ['all', ['==', ['get', 'class'], 'railway'], ['in', ['get', 'subclass'], ['literal', ['station', 'subway', 'halt']]]],
                ['==', ['get', 'class'], 'college'],
                ['all', ['==', ['get', 'class'], 'school'], ['==', ['get', 'subclass'], 'school']],
                ['in', ['get', 'subclass'], ['literal', ['supermarket', 'department_store', 'mall', 'works', 'factory', 'industrial']]],
                ['all', ['==', ['get', 'class'], 'office'], ['in', ['get', 'subclass'], ['literal', ['company', 'research', 'government']]], ['<=', ['coalesce', ['get', 'rank'], 99], 45]],
                ['in', ['get', 'class'], ['literal', ['hospital', 'town_hall', 'stadium']]],
              ],
            ],
            layout: {
              'symbol-sort-key': ['coalesce', ['get', 'rank'], 25],
              'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
              'text-font': ['Noto Sans Regular'],
              'text-size': 11,
              'text-max-width': 12,
            },
            paint: { 'text-color': '#F5EFDA', 'text-halo-color': '#1C1B18', 'text-halo-width': 2 },
          },
          {
            id: 'airports',
            type: 'symbol',
            source: 'openfreemap',
            'source-layer': 'aerodrome_label',
            minzoom: 6,
            filter: ['all', ['has', 'name'], ['!=', ['get', 'class'], 'private']],
            layout: {
              'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']],
              'text-font': ['Noto Sans Regular'],
              'text-size': 12,
            },
            paint: { 'text-color': '#BDF0EE', 'text-halo-color': '#1C1B18', 'text-halo-width': 2.4 },
          },
        ],
      },
    });

    map.on('sourcedata', (e) => {
      if (mode !== 'standard' && map.isStyleLoaded() && e.sourceId === 'dem' && e.isSourceLoaded && !map.getTerrain()) {
        map.setTerrain({ source: 'dem', exaggeration: 1.25 });
      }
    });

    mapRef.current = map;
    return () => map.remove();
  }, [center, zoom, mode, sunAzimuth]);

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        const m = mapRef.current;
        if (!m) return;
        if (e.key === 'ArrowUp') m.panBy([0, -80], { duration: 120 });
        if (e.key === 'ArrowDown') m.panBy([0, 80], { duration: 120 });
        if (e.key === 'ArrowLeft') m.panBy([-80, 0], { duration: 120 });
        if (e.key === 'ArrowRight') m.panBy([80, 0], { duration: 120 });
      }}
      className="w-full h-[420px] border border-[var(--strata-border-strong)]"
    >
      <div ref={ref} className="w-full h-full" />
    </div>
  );
}
`,
  },
  {
    id: 'qt-qss-parchment',
    target: 'qt',
    filename: 'strata_parchment.qss',
    zipPath: 'linux-qt-pyside6/strata_parchment.qss',
    language: 'css',
    summary: 'Complete Qt StyleSheet (QSS) for C++ Qt6, PySide6, and PyQt6 Linux desktop software in Parchment palette.',
    content: `/* Strata UI Kit — Qt6 / PySide6 / PyQt6 Stylesheet (Parchment Mode) */
QWidget {
    background-color: #DAD4BB;
    color: #4E4B42;
    font-family: "Manrope", "Noto Sans", sans-serif;
    font-size: 13px;
    selection-background-color: #4E4B42;
    selection-color: #DAD4BB;
}

QMainWindow, QDialog {
    background-color: #DAD4BB;
}

QFrame[frameShape="4"], QFrame[frameShape="5"] {
    color: #A8A28A;
}

QGroupBox {
    background-color: #E1DBC4;
    border: 1px solid #A8A28A;
    border-radius: 0px;
    margin-top: 22px;
    padding: 12px;
    font-weight: 600;
}

QGroupBox::title {
    subcontrol-origin: margin;
    subcontrol-position: top left;
    background-color: #D1CBAF;
    border: 1px solid #A8A28A;
    padding: 3px 10px;
}

QPushButton {
    background-color: #D1CBAF;
    color: #4E4B42;
    border: 1px solid #A8A28A;
    border-radius: 0px;
    padding: 8px 18px;
    min-height: 24px;
    font-weight: 600;
}

QPushButton:hover {
    background-color: #4E4B42;
    color: #DAD4BB;
    border-color: #4E4B42;
}

QPushButton:pressed {
    background-color: #36342D;
    color: #DAD4BB;
}

QPushButton[danger="true"] {
    color: #C44A39;
    border-color: #C44A39;
}

QPushButton[danger="true"]:hover {
    background-color: #C44A39;
    color: #DAD4BB;
}

QLineEdit, QPlainTextEdit, QTextEdit, QSpinBox, QComboBox {
    background-color: #D1CBAF;
    color: #4E4B42;
    border: 1px solid #A8A28A;
    border-radius: 0px;
    padding: 6px 10px;
}

QLineEdit:focus, QPlainTextEdit:focus, QComboBox:focus {
    border: 1px solid #4E4B42;
    background-color: #E1DBC4;
}

QTabWidget::pane {
    border: 1px solid #A8A28A;
    background-color: #E1DBC4;
    top: -1px;
}

QTabBar::tab {
    background-color: #D1CBAF;
    color: #4E4B42;
    border: 1px solid #A8A28A;
    padding: 8px 16px;
    margin-right: 2px;
    font-weight: 600;
}

QTabBar::tab:selected {
    background-color: #4E4B42;
    color: #DAD4BB;
    border-color: #4E4B42;
}

QListWidget, QTreeView, QTableView {
    background-color: #E1DBC4;
    border: 1px solid #A8A28A;
    gridline-color: #A8A28A;
    alternate-background-color: #D8D2BA;
}

QListWidget::item, QTableView::item {
    padding: 7px 10px;
}

QListWidget::item:selected, QTableView::item:selected {
    background-color: #4E4B42;
    color: #DAD4BB;
}

QHeaderView::section {
    background-color: #D1CBAF;
    color: #726D5E;
    border: none;
    border-right: 1px solid #A8A28A;
    border-bottom: 1px solid #A8A28A;
    padding: 6px 10px;
    font-weight: 600;
}

QProgressBar {
    background-color: #D1CBAF;
    border: 1px solid #A8A28A;
    border-radius: 0px;
    text-align: right;
    padding: 2px;
}

QProgressBar::chunk {
    background-color: #4E4B42;
    width: 10px;
    margin-right: 2px;
}

QScrollBar:vertical {
    background: #D1CBAF;
    width: 10px;
}

QScrollBar::handle:vertical {
    background: #A8A28A;
    min-height: 24px;
}

QScrollBar::handle:vertical:hover {
    background: #4E4B42;
}
`,
  },
  {
    id: 'qt-qss-obsidian',
    target: 'qt',
    filename: 'strata_obsidian.qss',
    zipPath: 'linux-qt-pyside6/strata_obsidian.qss',
    language: 'css',
    summary: 'Complete Qt StyleSheet (QSS) for C++ Qt6, PySide6, and PyQt6 Linux desktop software in Obsidian dark mode.',
    content: `/* Strata UI Kit — Qt6 / PySide6 / PyQt6 Stylesheet (Obsidian Mode) */
QWidget {
    background-color: #1C1B18;
    color: #DAD4BB;
    font-family: "Manrope", "Noto Sans", sans-serif;
    font-size: 13px;
    selection-background-color: #DAD4BB;
    selection-color: #1C1B18;
}

QMainWindow, QDialog {
    background-color: #1C1B18;
}

QGroupBox {
    background-color: #2B2823;
    border: 1px solid #3E3B33;
    border-radius: 0px;
    margin-top: 22px;
    padding: 12px;
    font-weight: 600;
}

QPushButton {
    background-color: #24221E;
    color: #DAD4BB;
    border: 1px solid #3E3B33;
    border-radius: 0px;
    padding: 8px 18px;
    min-height: 24px;
    font-weight: 600;
}

QPushButton:hover {
    background-color: #DAD4BB;
    color: #1C1B18;
    border-color: #DAD4BB;
}

QLineEdit, QPlainTextEdit, QTextEdit, QSpinBox, QComboBox {
    background-color: #24221E;
    color: #DAD4BB;
    border: 1px solid #3E3B33;
    border-radius: 0px;
    padding: 6px 10px;
}

QTabBar::tab {
    background-color: #24221E;
    color: #DAD4BB;
    border: 1px solid #3E3B33;
    padding: 8px 16px;
}

QTabBar::tab:selected {
    background-color: #DAD4BB;
    color: #1C1B18;
}

QListWidget, QTreeView, QTableView {
    background-color: #2B2823;
    border: 1px solid #3E3B33;
    gridline-color: #3E3B33;
}

QListWidget::item:selected, QTableView::item:selected {
    background-color: #DAD4BB;
    color: #1C1B18;
}

QProgressBar {
    background-color: #24221E;
    border: 1px solid #3E3B33;
    border-radius: 0px;
}

QProgressBar::chunk {
    background-color: #DAD4BB;
    width: 10px;
    margin-right: 2px;
}
`,
  },
  {
    id: 'qt-python-widgets',
    target: 'qt',
    filename: 'strata_widgets.py',
    zipPath: 'linux-qt-pyside6/strata_widgets.py',
    language: 'python',
    summary: 'PySide6 / PyQt6 custom widget module implementing the animated left-to-right ink sweep button and segmented block gauge.',
    content: `"""Strata UI Kit — Animated PySide6 Custom Widgets for Linux Desktop Apps."""
from PySide6.QtCore import QEasingCurve, QPropertyAnimation, Property, QRect, Qt
from PySide6.QtGui import QColor, QPainter, QPen
from PySide6.QtWidgets import QPushButton, QWidget


class StrataSweepButton(QPushButton):
    """QPushButton with signature left-to-right ink curtain sweep on hover."""

    def __init__(self, text: str, parent=None, dark: bool = False):
        super().__init__(text, parent)
        self._sweep = 0.0
        self._dark = dark
        self.setCursor(Qt.PointingHandCursor)
        self.setMinimumHeight(40)

        self._anim = QPropertyAnimation(self, b"sweep", self)
        self._anim.setDuration(150)
        self._anim.setEasingCurve(QEasingCurve.OutExpo)

    def get_sweep(self) -> float:
        return self._sweep

    def set_sweep(self, val: float):
        self._sweep = val
        self.update()

    sweep = Property(float, get_sweep, set_sweep)

    def enterEvent(self, event):
        self._anim.stop()
        self._anim.setStartValue(self._sweep)
        self._anim.setEndValue(1.0)
        self._anim.start()
        super().enterEvent(event)

    def leaveEvent(self, event):
        self._anim.stop()
        self._anim.setStartValue(self._sweep)
        self._anim.setEndValue(0.0)
        self._anim.start()
        super().leaveEvent(event)

    def paintEvent(self, event):
        p = QPainter(self)
        p.setRenderHint(QPainter.Antialiasing, False)
        rect = self.rect()

        bg = QColor("#24221E" if self._dark else "#D1CBAF")
        fill = QColor("#DAD4BB" if self._dark else "#4E4B42")
        border = QColor("#3E3B33" if self._dark else "#A8A28A")
        ink = QColor("#DAD4BB" if self._dark else "#4E4B42")
        inv = QColor("#1C1B18" if self._dark else "#DAD4BB")

        p.fillRect(rect, bg)
        if self._sweep > 0.0:
            fill_w = int(rect.width() * self._sweep)
            p.fillRect(QRect(0, 0, fill_w, rect.height()), fill)

        p.setPen(QPen(border, 1))
        p.drawRect(rect.adjusted(0, 0, -1, -1))

        # Square cursor marker
        marker_color = inv if self._sweep > 0.15 else ink
        p.fillRect(QRect(14, rect.height() // 2 - 4, 8, 8), marker_color)

        # Label text
        p.setPen(inv if self._sweep > 0.45 else ink)
        p.drawText(rect.adjusted(32, 0, -12, 0), Qt.AlignVCenter | Qt.AlignLeft, self.text())


class StrataSegmentedBar(QWidget):
    """Discrete rectangular block progress indicator."""

    def __init__(self, segments: int = 20, value: float = 0.75, parent=None):
        super().__init__(parent)
        self._segments = segments
        self._value = max(0.0, min(1.0, value))
        self.setMinimumHeight(20)

    def setValue(self, ratio: float):
        self._value = max(0.0, min(1.0, ratio))
        self.update()

    def paintEvent(self, event):
        p = QPainter(self)
        r = self.rect()
        p.fillRect(r, QColor("#D1CBAF"))
        p.setPen(QPen(QColor("#A8A28A"), 1))
        p.drawRect(r.adjusted(0, 0, -1, -1))

        pad = 3
        gap = 3
        inner_w = r.width() - pad * 2
        seg_w = max(2, (inner_w - gap * (self._segments - 1)) // self._segments)
        active = round(self._value * self._segments)

        for i in range(self._segments):
            x = pad + i * (seg_w + gap)
            color = QColor("#4E4B42") if i < active else QColor("#BFB9A1")
            p.fillRect(QRect(x, pad, seg_w, r.height() - pad * 2), color)
`,
  },
  {
    id: 'gtk4-css',
    target: 'gtk4',
    filename: 'strata-gtk4.css',
    zipPath: 'linux-gtk4/strata-gtk4.css',
    language: 'css',
    summary: 'Native Linux GTK4 / Libadwaita CSS stylesheet (drop into ~/.config/gtk-4.0/gtk.css or load via Gtk.CssProvider).',
    content: `/* Strata UI Kit — Linux GTK4 CSS Theme (Parchment Mode) */
@define-color window_bg_color #DAD4BB;
@define-color window_fg_color #4E4B42;
@define-color view_bg_color #E1DBC4;
@define-color view_fg_color #4E4B42;
@define-color headerbar_bg_color #D1CBAF;
@define-color headerbar_fg_color #4E4B42;
@define-color card_bg_color #E1DBC4;
@define-color accent_bg_color #4E4B42;
@define-color accent_fg_color #DAD4BB;
@define-color destructive_bg_color #C44A39;

window, .background {
  background-color: #DAD4BB;
  color: #4E4B42;
  font-family: "Manrope", "Cantarell", sans-serif;
}

headerbar {
  background-color: #D1CBAF;
  border-bottom: 1px solid #A8A28A;
  box-shadow: none;
  border-radius: 0px;
}

button {
  background-color: #D1CBAF;
  background-image: none;
  color: #4E4B42;
  border: 1px solid #A8A28A;
  border-radius: 0px;
  box-shadow: none;
  padding: 8px 16px;
  transition: background-color 140ms cubic-bezier(0.16, 1, 0.3, 1),
              color 140ms cubic-bezier(0.16, 1, 0.3, 1);
}

button:hover, button:checked {
  background-color: #4E4B42;
  color: #DAD4BB;
  border-color: #4E4B42;
}

button.destructive-action {
  border-color: #C44A39;
  color: #C44A39;
}

button.destructive-action:hover {
  background-color: #C44A39;
  color: #DAD4BB;
}

entry, spinbutton, textview {
  background-color: #D1CBAF;
  color: #4E4B42;
  border: 1px solid #A8A28A;
  border-radius: 0px;
  box-shadow: none;
}

entry:focus-within {
  border-color: #4E4B42;
  background-color: #E1DBC4;
}

listview > row, list > row {
  border-bottom: 1px solid alpha(#A8A28A, 0.45);
  border-radius: 0px;
  padding: 6px 12px;
}

listview > row:selected, list > row:selected {
  background-color: #4E4B42;
  color: #DAD4BB;
}

progressbar trough {
  background-color: #D1CBAF;
  border: 1px solid #A8A28A;
  border-radius: 0px;
  min-height: 12px;
}

progressbar progress {
  background-color: #4E4B42;
  border-radius: 0px;
}

switch {
  background-color: #D1CBAF;
  border: 1px solid #A8A28A;
  border-radius: 0px;
}

switch:checked {
  background-color: #4E4B42;
}

switch slider {
  background-color: #DAD4BB;
  border: 1px solid #4E4B42;
  border-radius: 0px;
}
`,
  },
  {
    id: 'godot-gd',
    target: 'godot',
    filename: 'strata_ui_fx.gd',
    zipPath: 'godot-4/strata_ui_fx.gd',
    language: 'gdscript',
    summary: 'Godot 4 GDScript component helper applying Strata StyleBoxFlat theme tokens and Tween-driven ink sweep animations.',
    content: `# Strata UI Kit — Godot 4 Theme Builder & Ink Sweep Helper
class_name StrataUI
extends RefCounted

const PARCHMENT := {
	"bg": Color("#DAD4BB"),
	"elevated": Color("#D1CBAF"),
	"panel": Color("#E1DBC4"),
	"ink": Color("#4E4B42"),
	"ink_inv": Color("#DAD4BB"),
	"border": Color("#A8A28A"),
	"danger": Color("#C44A39"),
}

static func build_theme() -> Theme:
	var theme := Theme.new()
	var normal := StyleBoxFlat.new()
	normal.bg_color = PARCHMENT.elevated
	normal.border_color = PARCHMENT.border
	normal.set_border_width_all(1)
	normal.set_content_margin_all(10)

	var hover := StyleBoxFlat.new()
	hover.bg_color = PARCHMENT.ink
	hover.border_color = PARCHMENT.ink
	hover.set_border_width_all(1)
	hover.set_content_margin_all(10)

	var panel_box := StyleBoxFlat.new()
	panel_box.bg_color = PARCHMENT.panel
	panel_box.border_color = PARCHMENT.border
	panel_box.set_border_width_all(1)
	panel_box.set_content_margin_all(14)

	theme.set_stylebox("normal", "Button", normal)
	theme.set_stylebox("hover", "Button", hover)
	theme.set_stylebox("pressed", "Button", hover)
	theme.set_color("font_color", "Button", PARCHMENT.ink)
	theme.set_color("font_hover_color", "Button", PARCHMENT.ink_inv)
	theme.set_color("font_pressed_color", "Button", PARCHMENT.ink_inv)
	theme.set_stylebox("panel", "PanelContainer", panel_box)
	theme.set_color("font_color", "Label", PARCHMENT.ink)
	return theme

static func attach_sweep(button: Button) -> void:
	var fill := ColorRect.new()
	fill.color = PARCHMENT.ink
	fill.mouse_filter = Control.MOUSE_FILTER_IGNORE
	fill.anchor_right = 0.0
	fill.anchor_bottom = 1.0
	fill.show_behind_parent = true
	button.add_child(fill)

	button.mouse_entered.connect(func():
		var tw := button.create_tween().set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)
		tw.tween_property(fill, "anchor_right", 1.0, 0.14)
	)
	button.mouse_exited.connect(func():
		var tw := button.create_tween().set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)
		tw.tween_property(fill, "anchor_right", 0.0, 0.14)
	)
`,
  },
  {
    id: 'cpp-imgui',
    target: 'imgui',
    filename: 'strata_imgui_theme.hpp',
    zipPath: 'cpp-imgui/strata_imgui_theme.hpp',
    language: 'cpp',
    summary: 'Single-header C++ Dear ImGui theme applying crisp 0px rounding, hairline borders, and Parchment/Obsidian RGBA tokens.',
    content: `// Strata UI Kit — Single-Header C++ Dear ImGui Style
#pragma once
#include "imgui.h"

namespace strata_ui {

inline void ApplyStrataStyle(bool obsidian_dark = false) {
    ImGuiStyle& style = ImGui::GetStyle();
    style.WindowRounding    = 0.0f;
    style.ChildRounding     = 0.0f;
    style.FrameRounding     = 0.0f;
    style.PopupRounding     = 0.0f;
    style.ScrollbarRounding = 0.0f;
    style.GrabRounding      = 0.0f;
    style.TabRounding       = 0.0f;

    style.WindowBorderSize  = 1.0f;
    style.FrameBorderSize   = 1.0f;
    style.PopupBorderSize   = 1.0f;
    style.WindowPadding     = ImVec2(14.0f, 14.0f);
    style.FramePadding      = ImVec2(12.0f, 7.0f);
    style.ItemSpacing       = ImVec2(10.0f, 8.0f);

    ImVec4* c = style.Colors;
    if (!obsidian_dark) {
        const ImVec4 bg       = ImVec4(0.855f, 0.831f, 0.733f, 1.0f); // #DAD4BB
        const ImVec4 elevated = ImVec4(0.820f, 0.796f, 0.686f, 1.0f); // #D1CBAF
        const ImVec4 panel    = ImVec4(0.882f, 0.859f, 0.769f, 1.0f); // #E1DBC4
        const ImVec4 ink      = ImVec4(0.306f, 0.294f, 0.259f, 1.0f); // #4E4B42
        const ImVec4 border   = ImVec4(0.659f, 0.635f, 0.541f, 1.0f); // #A8A28A

        c[ImGuiCol_Text]                 = ink;
        c[ImGuiCol_WindowBg]             = bg;
        c[ImGuiCol_ChildBg]              = panel;
        c[ImGuiCol_PopupBg]              = panel;
        c[ImGuiCol_Border]               = border;
        c[ImGuiCol_FrameBg]              = elevated;
        c[ImGuiCol_FrameBgHovered]       = ImVec4(0.784f, 0.761f, 0.647f, 1.0f);
        c[ImGuiCol_FrameBgActive]        = ink;
        c[ImGuiCol_TitleBg]              = elevated;
        c[ImGuiCol_TitleBgActive]        = ink;
        c[ImGuiCol_Button]               = elevated;
        c[ImGuiCol_ButtonHovered]        = ink;
        c[ImGuiCol_ButtonActive]         = ImVec4(0.21f, 0.20f, 0.17f, 1.0f);
        c[ImGuiCol_Header]               = elevated;
        c[ImGuiCol_HeaderHovered]        = ink;
        c[ImGuiCol_HeaderActive]         = ink;
        c[ImGuiCol_Tab]                  = elevated;
        c[ImGuiCol_TabActive]            = ink;
        c[ImGuiCol_PlotHistogram]        = ink;
        c[ImGuiCol_CheckMark]            = ink;
        c[ImGuiCol_SliderGrab]           = ink;
    } else {
        const ImVec4 bg       = ImVec4(0.110f, 0.106f, 0.094f, 1.0f); // #1C1B18
        const ImVec4 elevated = ImVec4(0.141f, 0.133f, 0.118f, 1.0f); // #24221E
        const ImVec4 panel    = ImVec4(0.169f, 0.157f, 0.137f, 1.0f); // #2B2823
        const ImVec4 ink      = ImVec4(0.855f, 0.831f, 0.733f, 1.0f); // #DAD4BB
        const ImVec4 border   = ImVec4(0.243f, 0.231f, 0.200f, 1.0f); // #3E3B33

        c[ImGuiCol_Text]                 = ink;
        c[ImGuiCol_WindowBg]             = bg;
        c[ImGuiCol_ChildBg]              = panel;
        c[ImGuiCol_PopupBg]              = panel;
        c[ImGuiCol_Border]               = border;
        c[ImGuiCol_FrameBg]              = elevated;
        c[ImGuiCol_FrameBgHovered]       = ImVec4(0.208f, 0.196f, 0.169f, 1.0f);
        c[ImGuiCol_FrameBgActive]        = ink;
        c[ImGuiCol_TitleBg]              = elevated;
        c[ImGuiCol_TitleBgActive]        = panel;
        c[ImGuiCol_Button]               = elevated;
        c[ImGuiCol_ButtonHovered]        = ink;
        c[ImGuiCol_Header]               = elevated;
        c[ImGuiCol_HeaderHovered]        = ink;
        c[ImGuiCol_Tab]                  = elevated;
        c[ImGuiCol_TabActive]            = ink;
        c[ImGuiCol_PlotHistogram]        = ink;
        c[ImGuiCol_CheckMark]            = ink;
        c[ImGuiCol_SliderGrab]           = ink;
    }
}

} // namespace strata_ui
`,
  },
];

export const BUNDLE_README = `# Strata UI Kit — Multi-Platform Design Bundle

A cohesive tactical design system engineered for consistent color tokens, 0px geometric framing, and left-to-right ink-sweep animations across web, Linux desktop, and game engine projects.

## Included Targets

1. **Design Tokens (\`tokens/\`)**
   - \`strata-tokens.css\` — CSS variables for Parchment (light) and Obsidian (dark) modes.
   - \`strata-tokens.json\` — Platform-agnostic JSON token definitions.

2. **Web & React (\`web-react/\`)**
   - \`strata-ui.tsx\` — Ready-to-use React + TypeScript primitives.
   - \`strata-tactical-map.tsx\` — Reusable MapLibre GL JS + DEM contour tactical map with fixed world-space directional lighting (\`anchor: 'map'\`).

3. **Linux Desktop — Qt6 / PySide6 / PyQt6 (\`linux-qt-pyside6/\`)**
   - \`strata_parchment.qss\` & \`strata_obsidian.qss\` — Drop-in Qt stylesheets for C++ Qt or Python PySide6.
   - \`strata_widgets.py\` — Custom QPushButton with animated left-to-right ink sweep & segmented block bar.

4. **Linux Desktop — GTK4 (\`linux-gtk4/\`)**
   - \`strata-gtk4.css\` — Load with \`Gtk.CssProvider\` or apply in \`~/.config/gtk-4.0/gtk.css\`.

5. **Godot 4 (\`godot-4/\`)**
   - \`strata_ui_fx.gd\` — \`StrataUI.build_theme()\` and \`StrataUI.attach_sweep(button)\` tween helper.

6. **C++ Dear ImGui (\`cpp-imgui/\`)**
   - \`strata_imgui_theme.hpp\` — Call \`strata_ui::ApplyStrataStyle()\` after \`ImGui::CreateContext()\`.
`;

export function getAllBundleZipEntries(): ZipEntryInput[] {
  return [
    { path: 'README.md', content: BUNDLE_README },
    ...BUNDLE_FILES.map((f) => ({ path: f.zipPath, content: f.content })),
  ];
}
