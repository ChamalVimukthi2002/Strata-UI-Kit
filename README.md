<p align="center">
  <img src="public/logo.svg" alt="Strata UI Kit Logo" width="320" />
</p>

# Strata UI Kit — Multi-Platform Tactical Design System & Theme Bundle

[![React](https://img.shields.io/badge/React_19-TypeScript-blue?style=flat-square)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-teal?style=flat-square)](https://tailwindcss.com/)
[![MapLibre GL JS](https://img.shields.io/badge/MapLibre_GL_JS-3D_Terrain_%26_Contour-orange?style=flat-square)](https://maplibre.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

**Strata UI Kit** is a production-grade, IP-safe futuristic tactical design system, interactive component workbench, and multi-platform theme bundle engineered for web applications, desktop software (Linux Qt/GTK4), game engines (Godot 4), and C++ toolkits (Dear ImGui).
 that's what the AI says. and the rest of everything too.
Demo: https://strata-ui-kit.ai.studio/

---

## 🏛️ Core Design Philosophy

- **Zero-Radius Geometry**: Sharp `0px` border-radius framing and crisp `1px` hairline structural grid borders.
- **Ink Sweep Motion**: Signature compositor-only `transform: scaleX()` left-to-right ink curtain sweep on hover and focus within `140ms` (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Dual Visual Modes**: Warm Parchment (light mode) and Obsidian (dark mode) token palettes with high-contrast tactical readability.
- **Tactical Cartography**: Interactive 2.5D/3D MapLibre GL JS viewport supporting live OpenStreetMap data, Terrarium DEM terrain elevation, hillshading with fixed world-space directional lighting (`anchor: 'map'`), and real-time contour isolines.

---

## ✨ Included Platforms & Targets

The built-in **Bundle Exporter** packages the design system for 5 distinct targets:
1. **Design Tokens (`tokens/`)**: W3C-compliant JSON tokens and CSS custom properties for Parchment and Obsidian themes.
2. **Web & React (`web-react/`)**: Drop-in React + TypeScript UI primitives (`StrataButton`, `StrataSegmentedBar`, `StrataQuantityStepper`, `StrataMemoryStack`, `StrataBootScreen`) and the reusable `StrataTacticalMap` component.
3. **Linux Desktop — Qt6 / PySide6 / PyQt6 (`linux-qt-pyside6/`)**: Complete QSS stylesheets and animated Python custom widgets (`StrataSweepButton`).
4. **Linux Desktop — GTK4 (`linux-gtk4/`)**: Native GTK4 / Libadwaita CSS theme.
5. **Godot 4 (`godot-4/`)**: GDScript theme builder (`StrataUI.build_theme()`) and Tween-driven ink sweep helper.
6. **C++ Dear ImGui (`cpp-imgui/`)**: Single-header theme (`strata_imgui_theme.hpp`) for real-time C++ developer tools.

---

## 🗺️ Tactical Map Features

- **2.5D / 3D Visual Modes**: Switch instantly between *Isometric*, *Topographic*, *Tactical*, and *Standard* rendering modes with smooth camera pitch and bearing transitions.
- **Fixed World-Space Lighting**: Sun azimuth locked relative to world coordinates (`anchor: 'map'`) so shadows and highlights remain consistent regardless of camera rotation.
- **Multi-Source Data**: Toggle between **OpenStreetMap + DEM** (live vector tiles, aerodrome overzoom, and AWS Terrarium elevation relief) and offline **Procedural GeoJSON** mode (procedural terrain ridges, river valley, contour bands, and architectural blocks).
- **Navigation Controls**: Mouse drag/pinch, touch gestures, zoom buttons, and full keyboard arrow support (`Arrow keys` to pan, `Alt + Arrows` to rotate/tilt, `+ / -` to zoom).
- **Key Places Filter**: Filter airports, train stations, universities, supermarkets, corporate HQs, factories, and hospitals with live viewport POI counts.

---

## 🚀 Quick Start & Development

Clone the repository and install dependencies:

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Build for production
npm run build
```

---

## 📦 Exporting the Bundle

Users can download the complete multi-platform theme bundle directly from the app interface as a standalone ZIP archive (`strata-ui-bundle.zip`), containing all code files, stylesheets, and integration instructions ready to drop into external projects.

---

## 📄 Data Attributions & Licensing

- **Map Data**: © OpenStreetMap contributors via [OpenFreeMap](https://openfreemap.org).
- **Elevation Data**: DEM Terrain tiles provided by Mapzen via AWS Open Data.
- **Mapping Engine**: [MapLibre GL JS](https://maplibre.org/) & `maplibre-contour`.
- **License**: MIT License. Feel free to use and adapt for your own applications and game UI kits.
