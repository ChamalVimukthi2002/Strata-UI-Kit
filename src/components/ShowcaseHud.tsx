import React, { useState } from 'react';
import {
  StrataBootScreen,
  StrataButton,
  StrataDivider,
  StrataMenuList,
  StrataModal,
  StrataPanel,
  StrataReticle,
  StrataSegmentedBar,
  StrataTabs,
} from '../kit/StrataPrimitives';
import { ItemShopView } from './ItemShopView';
import { SkillStackView } from './SkillStackView';
import { TacticalMapView } from './TacticalMapView';

const TOP_TABS = [
  { id: 'skills', label: 'Modules' },
  { id: 'map', label: 'Map' },
  { id: 'shop', label: 'Supply / Stepper' },
  { id: 'boot', label: 'Boot Screen' },
  { id: 'system', label: 'System' },
];

const SIDE_ITEMS = [
  { id: 'overview', label: 'Unit Summary', meta: '01' },
  { id: 'allocation', label: 'Memory Allocation', meta: '64 MB' },
  { id: 'bindings', label: 'Input Bindings', meta: '6 Keys' },
  { id: 'diagnostics', label: 'Self-Check', meta: 'Ready' },
];

export function ShowcaseHud() {
  const [activeTab, setActiveTab] = useState('skills');
  const [activeSide, setActiveSide] = useState('overview');
  const [memoryBudget, setMemoryBudget] = useState(72);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [bootReplayKey, setBootReplayKey] = useState(0);
  const [bootFullscreen, setBootFullscreen] = useState(false);

  return (
    <div className="relative border border-[var(--strata-border)] bg-[var(--strata-bg-panel)] p-5 md:p-6 overflow-hidden">
      {/* Subtle geometric reticle backdrop */}
      <StrataReticle className="absolute -right-12 -bottom-12 w-72 h-72 text-[var(--strata-ink)] opacity-45" />

      {/* Top HUD Bar inside Frame */}
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-[var(--strata-ink)] shrink-0" aria-hidden="true" />
            <h2
              className="font-display text-xl font-bold tracking-tight text-[var(--strata-ink)]"
              style={{ textShadow: '2px 2px 0px rgba(78, 75, 66, 0.16)' }}
            >
              {activeTab === 'skills'
                ? 'MODULES — Memory Stack Allocator'
                : activeTab === 'map'
                  ? 'MAP — Tactical Sector Grid'
                  : activeTab === 'shop'
                    ? 'SUPPLY — Purchase & Quantity'
                    : activeTab === 'boot'
                      ? 'LOADING — Boot Sequence'
                      : 'SYSTEM — Interface Blueprint'}
            </h2>
          </div>
          <StrataTabs tabs={TOP_TABS} activeTab={activeTab} onChange={setActiveTab} />
        </div>

        <StrataDivider nodes="dotted" />

        {/* Dynamic Active Tab Screen */}
        {activeTab === 'skills' && <SkillStackView />}
        {activeTab === 'map' && <TacticalMapView />}
        {activeTab === 'shop' && <ItemShopView />}
        {activeTab === 'boot' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--strata-ink-muted)]">
                Sequential system-check boot terminal with CRT mesh grid and spinning concentric reticle.
              </span>
              <div className="flex items-center gap-2">
                <StrataButton size="sm" onClick={() => setBootReplayKey((k) => k + 1)}>
                  Replay Sequence
                </StrataButton>
                <StrataButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setBootReplayKey((k) => k + 1);
                    setBootFullscreen(true);
                  }}
                >
                  Launch Fullscreen
                </StrataButton>
              </div>
            </div>
            <StrataBootScreen replayKey={bootReplayKey} />
          </div>
        )}

        {activeTab === 'system' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="text-xs font-medium text-[var(--strata-ink-muted)]">
                Navigation Index · Keyboard Arrow Support
              </div>
              <StrataMenuList
                items={SIDE_ITEMS}
                activeId={activeSide}
                onSelect={setActiveSide}
                ariaLabel="Blueprint Menu"
              />
              <div className="mt-auto pt-3 border-t border-[var(--strata-border)] flex items-center justify-between text-xs text-[var(--strata-ink-muted)]">
                <span>Cursor Motion</span>
                <span className="font-mono tabular-nums">140ms · Expo Out</span>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col">
              <StrataPanel
                title={`Section: ${SIDE_ITEMS.find((s) => s.id === activeSide)?.label}`}
                subtitle="Live Interactive Frame"
                surface="elevated"
                className="flex-1 flex flex-col"
              >
                <div className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-[var(--strata-border)]">
                    <div>
                      <div className="text-xs text-[var(--strata-ink-muted)]">Frame Radius</div>
                      <div className="font-mono text-lg font-semibold tabular-nums text-[var(--strata-ink)]">
                        0 px
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--strata-ink-muted)]">Hairline Stroke</div>
                      <div className="font-mono text-lg font-semibold tabular-nums text-[var(--strata-ink)]">
                        1 px Solid
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--strata-ink-muted)]">Allocated Capacity</div>
                      <div className="font-mono text-lg font-semibold tabular-nums text-[var(--strata-ink)]">
                        {memoryBudget} / 100 MB
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <StrataSegmentedBar
                      label="Core Interface Memory"
                      value={memoryBudget}
                      max={100}
                      segments={24}
                      unit="MB"
                    />
                    <StrataSegmentedBar
                      label="Render Budget Utilization"
                      value={48}
                      max={100}
                      segments={24}
                      tone="nominal"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <StrataButton
                        size="sm"
                        onClick={() => setMemoryBudget((prev) => Math.max(8, prev - 8))}
                      >
                        Decrease Allocation
                      </StrataButton>
                      <StrataButton
                        size="sm"
                        onClick={() => setMemoryBudget((prev) => Math.min(100, prev + 8))}
                      >
                        Increase Allocation
                      </StrataButton>
                    </div>
                    <StrataButton variant="primary" size="sm" onClick={() => setConfirmOpen(true)}>
                      Apply Configuration
                    </StrataButton>
                  </div>

                  {lastAction && (
                    <div className="px-3.5 py-2 border border-[var(--strata-border)] bg-[var(--strata-bg-panel)] text-xs text-[var(--strata-ink)]">
                      {lastAction}
                    </div>
                  )}
                </div>
              </StrataPanel>
            </div>
          </div>
        )}

        {/* Bottom Prompt Bar + Dotted Pattern Strip */}
        <div className="pt-2 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-2.5 border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] text-xs text-[var(--strata-ink)]">
            <span className="text-[var(--strata-ink-muted)]">
              {activeTab === 'skills'
                ? 'Load, reorder, or remove runtime modules in the Unit S-04 memory stack.'
                : activeTab === 'map'
                  ? 'Drag, pinch, or use Arrow keys to pan · Scroll/+/- to zoom (2–20) · Alt+Arrows to rotate/tilt.'
                  : activeTab === 'shop'
                    ? 'Use up/down controls or arrow keys (Shift for ×10) to adjust purchase quantity.'
                    : activeTab === 'boot'
                      ? 'Replay the sequential system-check loading sequence or test fullscreen mode.'
                      : 'Inspect memory allocation and confirmation modal interactions.'}
            </span>
            <span className="font-mono text-[11px] text-[var(--strata-ink-muted)]">
              ↑↓ Select · Enter Confirm · Esc Back
            </span>
          </div>
          <StrataDivider nodes="dotted" />
        </div>
      </div>

      <StrataModal
        open={confirmOpen}
        title="Confirm System Update"
        description={`Save ${memoryBudget} MB allocation for the system blueprint configuration?`}
        confirmLabel="Save Changes"
        onConfirm={() => {
          setLastAction(`Configuration saved (${memoryBudget} MB allocated).`);
          setConfirmOpen(false);
        }}
        onClose={() => setConfirmOpen(false)}
      />

      {bootFullscreen && (
        <StrataBootScreen
          fullscreen
          replayKey={bootReplayKey}
          onDismiss={() => setBootFullscreen(false)}
        />
      )}
    </div>
  );
}
