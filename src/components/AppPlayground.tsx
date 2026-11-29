import React, { useState } from 'react';
import {
  StrataButton,
  StrataColumn,
  StrataDataTable,
  StrataMenuList,
  StrataModal,
  StrataPanel,
  StrataSegmentedBar,
  StrataSlider,
  StrataTabs,
  StrataToggle,
} from '../kit/StrataPrimitives';

interface ProcessItem {
  id: string;
  pid: number;
  name: string;
  cpu: number;
  mem: number;
  status: string;
}

const INITIAL_PROCS: ProcessItem[] = [
  { id: 'p1', pid: 1420, name: 'wayland-compositor', cpu: 14, mem: 312, status: 'Running' },
  { id: 'p2', pid: 2184, name: 'strata-audio-daemon', cpu: 6, mem: 84, status: 'Running' },
  { id: 'p3', pid: 3902, name: 'rustc-analyzer', cpu: 42, mem: 1240, status: 'Active' },
  { id: 'p4', pid: 4410, name: 'qt6-asset-packer', cpu: 19, mem: 460, status: 'Sleeping' },
];

const SYNTH_PATCHES = [
  { id: 's1', label: '01. Sector Amber Pad', meta: '440 Hz' },
  { id: 's2', label: '02. Orbit Pulse Bass', meta: '110 Hz' },
  { id: 's3', label: '03. Beacon Chime Pluck', meta: '880 Hz' },
  { id: 's4', label: '04. Terminal Sub Drone', meta: '55 Hz' },
];

const MODULE_LOADOUT = [
  { id: 'c1', label: 'Core Kernel (Locked)', meta: '2 Slots' },
  { id: 'c2', label: 'Kinetic Output +4', meta: '14 Slots' },
  { id: 'c3', label: 'Regen Circuit +3', meta: '11 Slots' },
  { id: 'c4', label: 'Thruster Vector +2', meta: '9 Slots' },
];

export function AppPlayground() {
  const [domain, setDomain] = useState('linux');
  const [processes, setProcesses] = useState(INITIAL_PROCS);
  const [selectedPid, setSelectedPid] = useState('p1');
  const [terminateTarget, setTerminateTarget] = useState<ProcessItem | null>(null);

  const [patchId, setPatchId] = useState('s1');
  const [cutoff, setCutoff] = useState(64);
  const [resonance, setResonance] = useState(28);
  const [polyphony, setPolyphony] = useState(true);

  const [moduleId, setModuleId] = useState('c2');
  const [equippedModules, setEquippedModules] = useState<string[]>(['c1', 'c2', 'c3']);

  const procColumns: StrataColumn<ProcessItem>[] = [
    { key: 'pid', header: 'PID', align: 'right' },
    { key: 'name', header: 'Process' },
    { key: 'cpu', header: 'CPU %', align: 'right', render: (r) => `${r.cpu}%` },
    { key: 'mem', header: 'Memory', align: 'right', render: (r) => `${r.mem} MB` },
    { key: 'status', header: 'State', align: 'right' },
  ];

  const totalCpu = Math.min(100, processes.reduce((acc, p) => acc + p.cpu, 0));
  const totalMemMb = processes.reduce((acc, p) => acc + p.mem, 0);
  const selectedProc = processes.find((p) => p.id === selectedPid) ?? processes[0];

  const moduleCostMap: Record<string, number> = { c1: 2, c2: 14, c3: 11, c4: 9 };
  const usedSlots = equippedModules.reduce((sum, id) => sum + (moduleCostMap[id] ?? 0), 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <StrataTabs
          tabs={[
            { id: 'linux', label: 'Linux System Monitor' },
            { id: 'synth', label: 'Audio Synth Workstation' },
            { id: 'game', label: 'Module Stack Loadout' },
          ]}
          activeTab={domain}
          onChange={setDomain}
        />
        <span className="text-xs text-[var(--strata-ink-muted)]">
          Shared components across desktop, audio, and interactive interfaces
        </span>
      </div>

      {domain === 'linux' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <StrataDataTable
              columns={procColumns}
              rows={processes}
              selectedId={selectedPid}
              onRowClick={(row) => setSelectedPid(row.id)}
            />
            {processes.length < INITIAL_PROCS.length && (
              <div className="flex justify-end">
                <StrataButton size="sm" onClick={() => setProcesses(INITIAL_PROCS)}>
                  Restore Sample Processes
                </StrataButton>
              </div>
            )}
          </div>
          <div className="lg:col-span-4">
            <StrataPanel title="Host Utilization" subtitle="Live sample" surface="elevated">
              <div className="flex flex-col gap-4">
                <StrataSegmentedBar
                  label="Aggregate CPU Load"
                  value={totalCpu}
                  segments={20}
                  tone={totalCpu > 75 ? 'danger' : 'nominal'}
                />
                <StrataSegmentedBar
                  label="Resident Memory"
                  value={Math.round((totalMemMb / 4096) * 100)}
                  segments={20}
                  tone="default"
                />
                {selectedProc && (
                  <div className="pt-3 border-t border-[var(--strata-border)] flex flex-col gap-3">
                    <div className="text-xs text-[var(--strata-ink-muted)]">
                      Selected: <span className="font-mono text-[var(--strata-ink)]">{selectedProc.name}</span> (PID {selectedProc.pid})
                    </div>
                    <StrataButton
                      variant="danger"
                      size="sm"
                      disabled={selectedProc.id === 'p1'}
                      onClick={() => setTerminateTarget(selectedProc)}
                    >
                      {selectedProc.id === 'p1' ? 'Protected Compositor' : 'Send SIGTERM'}
                    </StrataButton>
                  </div>
                )}
              </div>
            </StrataPanel>
          </div>
        </div>
      )}

      {domain === 'synth' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <StrataPanel title="Patch Bank" subtitle="4 presets" surface="elevated">
              <StrataMenuList
                items={SYNTH_PATCHES}
                activeId={patchId}
                onSelect={setPatchId}
                ariaLabel="Synth Patch Bank"
              />
            </StrataPanel>
          </div>
          <div className="lg:col-span-7">
            <StrataPanel
              title={SYNTH_PATCHES.find((p) => p.id === patchId)?.label ?? 'Patch'}
              subtitle="Filter & Envelope"
            >
              <div className="flex flex-col gap-5">
                <StrataSlider
                  label="Low-Pass Cutoff"
                  value={cutoff}
                  min={10}
                  max={100}
                  unit="%"
                  onChange={setCutoff}
                />
                <StrataSlider
                  label="Filter Resonance"
                  value={resonance}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={setResonance}
                />
                <StrataToggle
                  label="Polyphonic Voice Allocation"
                  description="Allow 8 simultaneous voices"
                  checked={polyphony}
                  onChange={setPolyphony}
                />
                <StrataSegmentedBar
                  label="DSP Headroom"
                  value={polyphony ? 62 : 24}
                  segments={24}
                  tone="nominal"
                />
              </div>
            </StrataPanel>
          </div>
        </div>
      )}

      {domain === 'game' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <StrataPanel title="Module Stack Storage" subtitle="Select module" surface="elevated">
              <StrataMenuList
                items={MODULE_LOADOUT.map((c) => ({
                  ...c,
                  label: `${c.label}${equippedModules.includes(c.id) ? ' [Equipped]' : ''}`,
                }))}
                activeId={moduleId}
                onSelect={setModuleId}
                ariaLabel="Module Storage"
              />
            </StrataPanel>
          </div>
          <div className="lg:col-span-7">
            <StrataPanel title="Memory Storage Capacity" subtitle="Maximum 48 slots">
              <div className="flex flex-col gap-5">
                <StrataSegmentedBar
                  label="Allocated Module Slots"
                  value={usedSlots}
                  max={48}
                  segments={24}
                  unit="Slots"
                  tone={usedSlots > 40 ? 'warning' : 'default'}
                />
                <div className="text-sm text-[var(--strata-ink-muted)] leading-relaxed">
                  Selected module requires <span className="font-mono text-[var(--strata-ink)]">{moduleCostMap[moduleId]}</span> memory slots. Core Kernel remains locked for system stability.
                </div>
                <div className="flex items-center gap-3">
                  <StrataButton
                    variant={equippedModules.includes(moduleId) ? 'danger' : 'primary'}
                    disabled={moduleId === 'c1'}
                    onClick={() => {
                      if (equippedModules.includes(moduleId)) {
                        setEquippedModules((prev) => prev.filter((id) => id !== moduleId));
                      } else if (usedSlots + moduleCostMap[moduleId] <= 48) {
                        setEquippedModules((prev) => [...prev, moduleId]);
                      }
                    }}
                  >
                    {moduleId === 'c1'
                      ? 'Core Module Locked'
                      : equippedModules.includes(moduleId)
                        ? 'Unload Module'
                        : 'Load Module'}
                  </StrataButton>
                </div>
              </div>
            </StrataPanel>
          </div>
        </div>
      )}

      <StrataModal
        open={Boolean(terminateTarget)}
        title="Terminate Process"
        description={
          terminateTarget
            ? `Send SIGTERM to ${terminateTarget.name} (PID ${terminateTarget.pid})?`
            : ''
        }
        confirmLabel="Terminate"
        tone="danger"
        onConfirm={() => {
          if (terminateTarget) {
            setProcesses((prev) => prev.filter((p) => p.id !== terminateTarget.id));
            if (selectedPid === terminateTarget.id) {
              setSelectedPid('p1');
            }
          }
          setTerminateTarget(null);
        }}
        onClose={() => setTerminateTarget(null)}
      />
    </div>
  );
}
