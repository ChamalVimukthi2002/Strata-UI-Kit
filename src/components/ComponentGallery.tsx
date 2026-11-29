import React, { useState } from 'react';
import {
  StrataButton,
  StrataColumn,
  StrataDataTable,
  StrataInput,
  StrataMemoryStack,
  StrataModal,
  StrataPanel,
  StrataQuantityStepper,
  StrataSegmentedBar,
  StrataSlider,
  StrataToggle,
} from '../kit/StrataPrimitives';

interface ModuleRow {
  id: string;
  name: string;
  category: string;
  cost: number;
  state: string;
}

const INITIAL_MODULES: ModuleRow[] = [
  { id: 'm1', name: 'HUD: Telemetry Values', category: 'Display', cost: 4, state: 'Equipped' },
  { id: 'm2', name: 'HUD: Minimap Grid', category: 'Navigation', cost: 6, state: 'Equipped' },
  { id: 'm3', name: 'Regen Circuit', category: 'Support', cost: 12, state: 'Standby' },
  { id: 'm4', name: 'Overclock Buffer', category: 'Compute', cost: 16, state: 'Equipped' },
  { id: 'm5', name: 'Wave Emitter', category: 'Tactical', cost: 8, state: 'Standby' },
];

export function ComponentGallery() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRowId, setSelectedRowId] = useState('m1');
  const [audioCue, setAudioCue] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [sweepDuration, setSweepDuration] = useState(140);
  const [segmentsCount, setSegmentsCount] = useState(20);
  const [stepperQty, setStepperQty] = useState(4);
  const [stackSelected, setStackSelected] = useState<string>('s2');
  const [dangerModalOpen, setDangerModalOpen] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  const filteredModules = INITIAL_MODULES.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns: StrataColumn<ModuleRow>[] = [
    { key: 'name', header: 'Module Name' },
    { key: 'category', header: 'Category' },
    { key: 'cost', header: 'Slots', align: 'right', render: (r) => `${r.cost} pts` },
    { key: 'state', header: 'State', align: 'right' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Buttons & Interactive States */}
        <StrataPanel title="01. Action Buttons & Ink Sweep" subtitle="140ms scaleX curtain">
          <div className="flex flex-col gap-5">
            <p className="text-sm text-[var(--strata-ink-muted)] leading-relaxed">
              Buttons use zero border radius, 1px hairline framing, and a left-to-right ink sweep fill on hover or keyboard focus.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <StrataButton variant="primary" onClick={() => setResetNotice('Primary action triggered.')}>
                Confirm Selection
              </StrataButton>
              <StrataButton variant="secondary" onClick={() => setResetNotice('Secondary action triggered.')}>
                Inspect Details
              </StrataButton>
              <StrataButton variant="ghost" onClick={() => setResetNotice('Ghost action triggered.')}>
                Skip Step
              </StrataButton>
              <StrataButton variant="danger" onClick={() => setDangerModalOpen(true)}>
                Purge Cache
              </StrataButton>
            </div>
            {resetNotice && (
              <div className="text-xs font-mono text-[var(--strata-ink-muted)] pt-2 border-t border-[var(--strata-border)]">
                Last event: {resetNotice}
              </div>
            )}
          </div>
        </StrataPanel>

        {/* Form Controls & Toggles */}
        <StrataPanel title="02. Form Controls, Sliders & Switches" subtitle="Binary geometry">
          <div className="flex flex-col gap-4">
            <StrataInput
              label="Filter Modules"
              placeholder="Type name or category (e.g. Display)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <StrataToggle
                label="Tactile Hover Tone"
                description="Synthesize oscillator cue"
                checked={audioCue}
                onChange={setAudioCue}
              />
              <StrataToggle
                label="Strict Grid Overlay"
                description="Show baseline cell guides"
                checked={highContrast}
                onChange={setHighContrast}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <StrataSlider
                label="Sweep Speed"
                value={sweepDuration}
                min={80}
                max={300}
                step={10}
                unit=" ms"
                onChange={setSweepDuration}
              />
              <StrataSlider
                label="Gauge Segments"
                value={segmentsCount}
                min={8}
                max={32}
                step={2}
                unit=" blocks"
                onChange={setSegmentsCount}
              />
            </div>
          </div>
        </StrataPanel>
      </div>

      {/* Segmented Gauges & High-Density Data Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5">
          <StrataPanel title="03. Segmented Block Gauges" subtitle="Discrete bar states">
            <div className="flex flex-col gap-4">
              <StrataSegmentedBar label="Integrity Reserve" value={92} segments={segmentsCount} tone="nominal" />
              <StrataSegmentedBar label="Thermal Load" value={68} segments={segmentsCount} tone="warning" />
              <StrataSegmentedBar label="Buffer Saturation" value={88} segments={segmentsCount} tone="danger" />
              <StrataSegmentedBar label="Sync Progress" value={45} segments={segmentsCount} tone="default" />
            </div>
          </StrataPanel>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-sm font-semibold text-[var(--strata-ink)]">
              04. Sortable Tabular Data Grid
            </h3>
            <span className="text-xs font-mono tabular-nums text-[var(--strata-ink-muted)]">
              {filteredModules.length} of {INITIAL_MODULES.length} items
            </span>
          </div>
          {filteredModules.length > 0 ? (
            <StrataDataTable
              columns={columns}
              rows={filteredModules}
              selectedId={selectedRowId}
              onRowClick={(row) => setSelectedRowId(row.id)}
            />
          ) : (
            <div className="border border-[var(--strata-border)] bg-[var(--strata-bg-panel)] p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-[var(--strata-ink-muted)]">
                No modules match "{searchQuery}".
              </p>
              <StrataButton size="sm" onClick={() => setSearchQuery('')}>
                Clear Filter
              </StrataButton>
            </div>
          )}
        </div>
      </div>

      {/* Increment/Decrement Menu & Vertical Memory Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StrataPanel title="05. Increment / Decrement Value Menu" subtitle="Up/Down & Shift×10 support">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <StrataQuantityStepper
              label="Quantity"
              value={stepperQty}
              min={1}
              max={99}
              unitPrice={300}
              priceSuffix="CR"
              onChange={setStepperQty}
              onConfirm={() => setResetNotice(`Confirmed quantity: ${stepperQty} (${stepperQty * 300} CR).`)}
            />
            <div className="flex flex-col gap-2 text-sm text-[var(--strata-ink-muted)] leading-relaxed">
              <p>
                Compact numeric quantity selector with upward/downward steppers, keyboard arrow support, and live total calculation.
              </p>
              <span className="font-mono text-xs text-[var(--strata-ink)]">
                Current Value: {stepperQty} · Total: {(stepperQty * 300).toLocaleString()} CR
              </span>
            </div>
          </div>
        </StrataPanel>

        <StrataPanel title="06. Vertical Memory Stack" subtitle="Proportional capacity slices">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <StrataMemoryStack
              blocks={[
                { id: 's1', label: 'Core Kernel', cost: 4, tone: 'core' },
                { id: 's2', label: 'Kinetic +3', cost: 12, tone: 'attack' },
                { id: 's3', label: 'Regen Circuit', cost: 14, tone: 'support' },
                { id: 's4', label: 'HUD Grid', cost: 8, tone: 'system' },
              ]}
              totalCapacity={64}
              unlockedCapacity={48}
              selectedId={stackSelected}
              onSelect={setStackSelected}
              heightPx={220}
            />
            <div className="flex flex-col gap-2 text-sm text-[var(--strata-ink-muted)] leading-relaxed">
              <p>
                Allocates discrete modules into a fixed capacity column. Selecting any slice pops it outward with the nib cursor while showing free and locked space below.
              </p>
              <span className="font-mono text-xs text-[var(--strata-ink)]">
                Selected Slice: {stackSelected.toUpperCase()}
              </span>
            </div>
          </div>
        </StrataPanel>
      </div>

      <StrataModal
        open={dangerModalOpen}
        title="Purge Local Cache"
        description="This will clear temporary layout state and reset module selections back to factory defaults."
        confirmLabel="Purge Data"
        tone="danger"
        onConfirm={() => {
          setSearchQuery('');
          setSelectedRowId('m1');
          setResetNotice('Local state reset to factory baseline.');
          setDangerModalOpen(false);
        }}
        onClose={() => setDangerModalOpen(false)}
      />
    </div>
  );
}
