import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import {
  StrataButton,
  StrataCursor,
  StrataMemoryStack,
  StrataPanel,
  StrataSegmentedBar,
  StrataStackBlock,
} from '../kit/StrataPrimitives';
import { strataAudio } from '../kit/strataAudio';

interface RuntimeModule extends StrataStackBlock {
  description: string;
  stats: {
    primaryOut?: number;
    secondaryOut?: number;
    rangedOut?: number;
    shielding?: number;
    integrity?: number;
  };
}

const MODULE_CATALOG: RuntimeModule[] = [
  {
    id: 'kernel',
    label: 'Core Kernel',
    cost: 2,
    tone: 'core',
    locked: true,
    description: 'Primary S-04 operating kernel interface. Unmounting halts unit execution.',
    stats: {},
  },
  {
    id: 'hud-integrity',
    label: 'HUD: Integrity Bar',
    cost: 2,
    tone: 'system',
    description: 'Renders unit core integrity telemetry on primary visor.',
    stats: {},
  },
  {
    id: 'kinetic-3',
    label: 'Kinetic Output +3',
    cost: 7,
    tone: 'attack',
    description: 'Increases primary and secondary actuator output by +12%.',
    stats: { primaryOut: 280, secondaryOut: 224 },
  },
  {
    id: 'ballistic-3',
    label: 'Ballistic Output +3',
    cost: 7,
    tone: 'attack',
    description: 'Boosts autonomous drone projectile output by +15%.',
    stats: { rangedOut: 38 },
  },
  {
    id: 'wave-2',
    label: 'Wave Emitter +2',
    cost: 8,
    tone: 'attack',
    description: 'Discharges a directional kinetic pulse on primary strikes.',
    stats: { primaryOut: 110, secondaryOut: 95 },
  },
  {
    id: 'regen-3',
    label: 'Regen Circuit +3',
    cost: 11,
    tone: 'support',
    description: 'Restores 20% core integrity after neutralizing hostile targets.',
    stats: { integrity: 320 },
  },
  {
    id: 'thruster-2',
    label: 'Thruster Vector +2',
    cost: 9,
    tone: 'support',
    description: 'Extends dash impulse vector and phase-evasion window.',
    stats: { shielding: 64 },
  },
  {
    id: 'dampener-2',
    label: 'Impact Dampener +2',
    cost: 6,
    tone: 'support',
    description: 'Grants brief stagger stabilization after kinetic impact.',
    stats: { shielding: 88 },
  },
  {
    id: 'overclock-2',
    label: 'Chrono Buffer +2',
    cost: 9,
    tone: 'attack',
    description: 'Dilates local sensor clock for 2.5s after a clean dodge maneuver.',
    stats: { primaryOut: 140 },
  },
];

export function SkillStackView() {
  const [equippedIds, setEquippedIds] = useState<string[]>([
    'kernel',
    'hud-integrity',
    'kinetic-3',
    'ballistic-3',
    'wave-2',
    'regen-3',
  ]);
  const [selectedModId, setSelectedModId] = useState<string>('wave-2');
  const [hoveredModId, setHoveredModId] = useState<string | null>(null);
  const [unlockedCapacity, setUnlockedCapacity] = useState<number>(72);
  const totalCapacity = 96;

  const equippedModules = equippedIds
    .map((id) => MODULE_CATALOG.find((c) => c.id === id))
    .filter((c): c is RuntimeModule => Boolean(c));

  const storageUsed = equippedModules.reduce((sum, c) => sum + c.cost, 0);
  const selectedMod = MODULE_CATALOG.find((c) => c.id === selectedModId) ?? MODULE_CATALOG[0];
  const isSelectedEquipped = equippedIds.includes(selectedMod.id);

  // Aggregate live Unit Status numbers from loaded modules
  const bonusPrimary = equippedModules.reduce((s, c) => s + (c.stats.primaryOut ?? 0), 0);
  const bonusSecondary = equippedModules.reduce((s, c) => s + (c.stats.secondaryOut ?? 0), 0);
  const bonusRanged = equippedModules.reduce((s, c) => s + (c.stats.rangedOut ?? 0), 0);
  const bonusShield = equippedModules.reduce((s, c) => s + (c.stats.shielding ?? 0), 0);
  const bonusIntegrity = equippedModules.reduce((s, c) => s + (c.stats.integrity ?? 0), 0);

  const toggleEquip = (mod: RuntimeModule) => {
    if (mod.locked) {
      strataAudio.playAlert();
      return;
    }
    if (equippedIds.includes(mod.id)) {
      strataAudio.playBack();
      setEquippedIds((prev) => prev.filter((id) => id !== mod.id));
    } else if (storageUsed + mod.cost <= unlockedCapacity) {
      strataAudio.playSelect();
      setEquippedIds((prev) => [...prev, mod.id]);
    } else {
      strataAudio.playAlert();
    }
  };

  const moveModule = (id: string, delta: -1 | 1) => {
    const idx = equippedIds.indexOf(id);
    if (idx === -1) return;
    const targetIdx = idx + delta;
    if (targetIdx < 1 || targetIdx >= equippedIds.length) return; // keep Core Kernel at top
    strataAudio.playHover();
    const copy = [...equippedIds];
    [copy[idx], copy[targetIdx]] = [copy[targetIdx], copy[idx]];
    setEquippedIds(copy);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[var(--strata-border)]">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-lg font-bold tracking-wide text-[var(--strata-ink)]">
            Runtime Modules — Unit S-04 (Tactical Loadout)
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] font-mono text-xs tabular-nums">
            Stack Used : <span className="font-semibold">{storageUsed}</span> / {unlockedCapacity}
          </div>
          <StrataButton
            size="sm"
            onClick={() => setUnlockedCapacity((c) => (c >= totalCapacity ? 72 : Math.min(totalCapacity, c + 8)))}
          >
            {unlockedCapacity >= totalCapacity ? 'Reset Capacity (72)' : 'Expand Capacity (+8)'}
          </StrataButton>
        </div>
      </div>

      {/* 3-Column Memory Stack Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Module Inventory List */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          <div className="text-xs font-medium text-[var(--strata-ink-muted)] pb-1">
            Available Modules · Click to inspect or toggle
          </div>
          <div className="border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] p-2 flex flex-col gap-1 max-h-[370px] overflow-y-auto">
            {MODULE_CATALOG.map((mod) => {
              const equipped = equippedIds.includes(mod.id);
              const selected = mod.id === selectedModId;
              const highlighted = selected || hoveredModId === mod.id;
              const fits = storageUsed + mod.cost <= unlockedCapacity;

              return (
                <div
                  key={mod.id}
                  className={`py-[2px] border-y transition-colors duration-100 ${
                    highlighted ? 'border-[var(--strata-border-strong)]' : 'border-transparent'
                  }`}
                >
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setHoveredModId(mod.id);
                      strataAudio.playHover();
                    }}
                    onMouseLeave={() => setHoveredModId(null)}
                    onClick={() => {
                      strataAudio.playSelect();
                      setSelectedModId(mod.id);
                    }}
                    className={`strata-sweep flex items-center justify-between gap-3 w-full px-3 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]'
                        : 'bg-transparent text-[var(--strata-ink)]'
                    } ${!equipped && !fits ? 'opacity-50' : ''}`}
                    data-active={selected ? 'true' : 'false'}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {highlighted ? (
                        <StrataCursor direction="right" className="w-3.5 h-2" />
                      ) : (
                        <span
                          className={`w-2 h-2 shrink-0 ${
                            equipped ? 'bg-current' : 'border border-current opacity-50'
                          }`}
                        />
                      )}
                      <span className="font-medium truncate">{mod.label}</span>
                      {equipped && <span className="text-[10px] opacity-80">◆</span>}
                    </span>
                    <span className="font-mono tabular-nums shrink-0">[{mod.cost}]</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Contextual Selected Module Action Bar */}
          <div className="border border-[var(--strata-border)] bg-[var(--strata-bg-panel)] p-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--strata-ink)]">
                {selectedMod.label} [{selectedMod.cost}]
              </span>
              <span className="font-mono text-[11px] text-[var(--strata-ink-muted)]">
                {selectedMod.locked ? 'Core Locked' : isSelectedEquipped ? 'Loaded in S-04' : 'In Storage'}
              </span>
            </div>
            <p className="text-xs text-[var(--strata-ink-muted)] leading-relaxed">
              {selectedMod.description}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <StrataButton
                size="sm"
                variant={isSelectedEquipped ? 'danger' : 'primary'}
                disabled={selectedMod.locked || (!isSelectedEquipped && storageUsed + selectedMod.cost > unlockedCapacity)}
                onClick={() => toggleEquip(selectedMod)}
              >
                {isSelectedEquipped ? <Trash2 className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>
                  {selectedMod.locked
                    ? 'Required Kernel'
                    : isSelectedEquipped
                      ? 'Remove'
                      : storageUsed + selectedMod.cost > unlockedCapacity
                        ? 'Insufficient Space'
                        : 'Load to S-04'}
                </span>
              </StrataButton>

              {isSelectedEquipped && !selectedMod.locked && (
                <>
                  <StrataButton size="sm" showMarker={false} onClick={() => moveModule(selectedMod.id, -1)}>
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>Move Up</span>
                  </StrataButton>
                  <StrataButton size="sm" showMarker={false} onClick={() => moveModule(selectedMod.id, 1)}>
                    <ArrowDown className="w-3.5 h-3.5" />
                    <span>Move Down</span>
                  </StrataButton>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Center: Vertical Memory Stack */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center py-2">
          <StrataMemoryStack
            blocks={equippedModules}
            totalCapacity={totalCapacity}
            unlockedCapacity={unlockedCapacity}
            selectedId={selectedModId}
            onSelect={setSelectedModId}
            heightPx={380}
          />
        </div>

        {/* Right: Unit Live Status Card */}
        <div className="lg:col-span-4">
          <StrataPanel title="Status" subtitle="Core Profile · Rev 3.3" surface="elevated">
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between border-b border-[var(--strata-border)] pb-2">
                <span className="font-display text-base font-bold text-[var(--strata-ink)]">Unit S-04</span>
                <span className="font-mono text-xs tabular-nums text-[var(--strata-ink-muted)]">Tier: 33</span>
              </div>

              <div className="flex flex-col gap-1.5 text-xs font-mono tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[var(--strata-ink-muted)]">Credits (CR)</span>
                  <span className="text-[var(--strata-ink)]">5,323</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--strata-ink-muted)]">Telemetry XP</span>
                  <span className="text-[var(--strata-ink)]">74,158</span>
                </div>
                <div className="pt-1">
                  <StrataSegmentedBar
                    label="Integrity"
                    value={2643 + bonusIntegrity}
                    max={2643 + bonusIntegrity}
                    segments={16}
                    unit="HP"
                    tone="nominal"
                  />
                </div>
              </div>

              <div className="border-t border-[var(--strata-border)] pt-2.5 flex flex-col gap-1.5 text-xs font-mono tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[var(--strata-ink-muted)]">Primary Output</span>
                  <span className="text-[var(--strata-ink)]">
                    2,338 {bonusPrimary > 0 ? <span className="text-[var(--strata-nominal)]">+{bonusPrimary}</span> : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--strata-ink-muted)]">Secondary Output</span>
                  <span className="text-[var(--strata-ink)]">
                    1,876 {bonusSecondary > 0 ? <span className="text-[var(--strata-nominal)]">+{bonusSecondary}</span> : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--strata-ink-muted)]">Ranged Output</span>
                  <span className="text-[var(--strata-ink)]">
                    150 {bonusRanged > 0 ? <span className="text-[var(--strata-nominal)]">+{bonusRanged}</span> : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--strata-ink-muted)]">Shielding</span>
                  <span className="text-[var(--strata-ink)]">
                    734 {bonusShield > 0 ? <span className="text-[var(--strata-nominal)]">+{bonusShield}</span> : ''}
                  </span>
                </div>
              </div>

              {/* Slot Matrix */}
              <div className="border-t border-[var(--strata-border)] pt-3 flex flex-col items-center gap-2">
                <div className="grid grid-cols-10 gap-1 w-full">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-3 border border-[var(--strata-border)] ${
                        i < equippedModules.length ? 'bg-[var(--strata-ink)]' : 'bg-transparent'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-[11px] tracking-widest text-[var(--strata-ink-muted)]">
                  {storageUsed <= unlockedCapacity ? 'NO ERROR' : 'CAPACITY EXCEEDED'}
                </span>
              </div>
            </div>
          </StrataPanel>
        </div>
      </div>
    </div>
  );
}
