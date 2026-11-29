import React, { useEffect, useState } from 'react';
import { Download, Moon, Power, Sun, Volume2, VolumeX } from 'lucide-react';
import { getAllBundleZipEntries } from './bundle/bundleTemplates';
import { AppPlayground } from './components/AppPlayground';
import { BundleExporter } from './components/BundleExporter';
import { ComponentGallery } from './components/ComponentGallery';
import { ShowcaseHud } from './components/ShowcaseHud';
import { TokenInspector } from './components/TokenInspector';
import { StrataBootScreen, StrataButton, StrataDivider } from './kit/StrataPrimitives';
import { strataAudio } from './kit/strataAudio';
import { triggerZipDownload } from './utils/zipBuilder';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [bootOverlayOpen, setBootOverlayOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    strataAudio.setEnabled(next);
    if (next) {
      strataAudio.playSelect();
    }
  };

  const handleDownloadAll = () => {
    strataAudio.playSelect();
    triggerZipDownload('strata-ui-bundle.zip', getAllBundleZipEntries());
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[var(--strata-border)] bg-[var(--strata-bg)]/95 backdrop-blur-xs">
        <div className="max-w-[1320px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[var(--strata-ink)] whitespace-nowrap shrink-0"
          >
            Strata UI Kit
          </a>

          {/* Zone 2: single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--strata-ink-muted)]">
            <a
              href="#blueprint"
              className="hover:text-[var(--strata-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Blueprint
            </a>
            <a
              href="#components"
              className="hover:text-[var(--strata-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Components
            </a>
            <a
              href="#tokens"
              className="hover:text-[var(--strata-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Tokens
            </a>
            <a
              href="#bundle"
              className="hover:text-[var(--strata-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Bundle Export
            </a>
            <a
              href="#playground"
              className="hover:text-[var(--strata-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              Playground
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <StrataButton variant="primary" size="sm" onClick={handleDownloadAll}>
              <Download className="w-3.5 h-3.5" />
              <span>Download Bundle</span>
            </StrataButton>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1320px] w-full mx-auto px-6 py-10 flex flex-col gap-14">
        {/* Hero & Workbench Controls */}
        <section id="blueprint" className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <div className="text-xs font-medium text-[var(--strata-ink-muted)]">
                Cross-Platform Tactical Design System · Web, Linux Qt6, GTK4, Godot 4, C++ ImGui
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--strata-ink)] text-balance">
                Unified tactical UI kit and multi-target theme bundle
              </h1>
              <p className="text-base leading-relaxed text-[var(--strata-ink-muted)]">
                Built around warm parchment and obsidian ink tokens, zero-radius hairline framing, and 140ms ink-sweep interactions so your web apps, Linux tools, and games share one visual identity.
              </p>
            </div>

            {/* Interactive Workbench Mode Controls */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <StrataButton
                size="sm"
                onClick={() => {
                  strataAudio.playSelect();
                  setIsDark((prev) => !prev);
                }}
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{isDark ? 'Switch to Parchment' : 'Switch to Obsidian'}</span>
              </StrataButton>
              <StrataButton size="sm" onClick={toggleSound}>
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{soundEnabled ? 'UI Audio: On' : 'UI Audio: Off'}</span>
              </StrataButton>
              <StrataButton size="sm" onClick={() => setBootOverlayOpen(true)}>
                <Power className="w-3.5 h-3.5" />
                <span>Boot Sequence</span>
              </StrataButton>
            </div>
          </div>

          <ShowcaseHud />
        </section>

        <StrataDivider nodes="ends" />

        {/* Section 2: Interactive Component Library */}
        <section id="components" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--strata-ink)]">
              Interactive Component Primitives
            </h2>
            <p className="text-sm text-[var(--strata-ink-muted)]">
              Test hover ink sweeps, segmented resource bars, keyboard navigation, and sortable data tables.
            </p>
          </div>
          <ComponentGallery />
        </section>

        <StrataDivider nodes="ends" />

        {/* Section 3: Design Tokens & Motion */}
        <section id="tokens" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--strata-ink)]">
              Design Tokens & Motion Specs
            </h2>
            <p className="text-sm text-[var(--strata-ink-muted)]">
              Click any color swatch to copy its active hex value, or test the compositor-only ink sweep timing.
            </p>
          </div>
          <TokenInspector isDark={isDark} />
        </section>

        <StrataDivider nodes="ends" />

        {/* Section 4: Multi-Platform Bundle Export */}
        <section id="bundle" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--strata-ink)]">
              Multi-Platform Theme & Code Bundle
            </h2>
            <p className="text-sm text-[var(--strata-ink-muted)]">
              Inspect individual target implementations or download the complete portable ZIP archive for your projects.
            </p>
          </div>
          <BundleExporter />
        </section>

        <StrataDivider nodes="ends" />

        {/* Section 5: Cross-Domain Consistency Playground */}
        <section id="playground" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--strata-ink)]">
              Cross-Application Consistency Playground
            </h2>
            <p className="text-sm text-[var(--strata-ink-muted)]">
              Preview how the exact same component primitives adapt cleanly across desktop software, audio tools, and interactive menus.
            </p>
          </div>
          <AppPlayground />
        </section>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] mt-8">
        <div className="max-w-[1320px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--strata-ink-muted)]">
          <div className="flex flex-col gap-1">
            <span>Strata UI Kit — Portable Design System & Multi-Target Bundle</span>
            <span className="text-[11px] opacity-85">
              Map data © OpenStreetMap contributors via OpenFreeMap · Elevation: AWS / Mapzen Terrain Tiles · MapLibre GL JS
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#blueprint" className="hover:text-[var(--strata-ink)]">Blueprint</a>
            <a href="#components" className="hover:text-[var(--strata-ink)]">Components</a>
            <a href="#bundle" className="hover:text-[var(--strata-ink)]">Bundle Export</a>
          </div>
        </div>
      </footer>

      {bootOverlayOpen && (
        <StrataBootScreen
          fullscreen
          onDismiss={() => setBootOverlayOpen(false)}
        />
      )}
    </div>
  );
}
