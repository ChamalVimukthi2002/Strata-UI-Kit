import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { StrataButton, StrataPanel } from '../kit/StrataPrimitives';
import { strataAudio } from '../kit/strataAudio';

interface ColorTokenSpec {
  name: string;
  cssVar: string;
  parchmentHex: string;
  obsidianHex: string;
  role: string;
}

const COLOR_TOKENS: ColorTokenSpec[] = [
  { name: 'Primary Canvas', cssVar: '--strata-bg', parchmentHex: '#DAD4BB', obsidianHex: '#1C1B18', role: '60% dominant viewport field' },
  { name: 'Elevated Surface', cssVar: '--strata-bg-elevated', parchmentHex: '#D1CBAF', obsidianHex: '#24221E', role: 'Header bands, inputs, list rows' },
  { name: 'Panel Surface', cssVar: '--strata-bg-panel', parchmentHex: '#E1DBC4', obsidianHex: '#2B2823', role: 'Detail containers and tables' },
  { name: 'Primary Ink', cssVar: '--strata-ink', parchmentHex: '#4E4B42', obsidianHex: '#DAD4BB', role: 'Primary text, cursors, active fill' },
  { name: 'Muted Ink', cssVar: '--strata-ink-muted', parchmentHex: '#726D5E', obsidianHex: '#9D9783', role: 'Secondary metadata and table headers' },
  { name: 'Hairline Border', cssVar: '--strata-border', parchmentHex: '#A8A28A', obsidianHex: '#3E3B33', role: '1px structural grid framing' },
  { name: 'Alert Rust', cssVar: '--strata-danger', parchmentHex: '#C44A39', obsidianHex: '#D96554', role: 'Destructive actions and fault states' },
  { name: 'Tactical Sage', cssVar: '--strata-nominal', parchmentHex: '#5C6F50', obsidianHex: '#7E966E', role: 'Nominal reserve and healthy status' },
];

export function TokenInspector({ isDark }: { isDark: boolean }) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [sweepReplay, setSweepReplay] = useState(false);

  const copyText = (key: string, value: string) => {
    navigator.clipboard.writeText(value).catch(() => {});
    strataAudio.playSelect();
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1400);
  };

  return (
    <div className="flex flex-col gap-6">
      <StrataPanel
        title="Color Tokens & Surface Hierarchy"
        subtitle={isDark ? 'Active Mode: Obsidian' : 'Active Mode: Parchment'}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLOR_TOKENS.map((token) => {
            const activeHex = isDark ? token.obsidianHex : token.parchmentHex;
            return (
              <button
                key={token.cssVar}
                type="button"
                onClick={() => copyText(token.cssVar, activeHex)}
                className="group flex flex-col border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] hover:border-[var(--strata-border-strong)] text-left transition-colors cursor-pointer"
              >
                <div
                  className="h-16 w-full border-b border-[var(--strata-border)] flex items-end justify-end p-2"
                  style={{ backgroundColor: activeHex }}
                >
                  <span className="px-1.5 py-0.5 text-[11px] font-mono bg-[var(--strata-bg)] text-[var(--strata-ink)] border border-[var(--strata-border)]">
                    {copiedKey === token.cssVar ? (
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3 h-3" /> Copied
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Copy className="w-3 h-3 opacity-60 group-hover:opacity-100" /> {activeHex}
                      </span>
                    )}
                  </span>
                </div>
                <div className="p-3 flex flex-col gap-1">
                  <div className="text-sm font-semibold text-[var(--strata-ink)]">{token.name}</div>
                  <div className="font-mono text-xs text-[var(--strata-ink-muted)]">{token.cssVar}</div>
                  <div className="text-xs text-[var(--strata-ink-muted)] pt-1">{token.role}</div>
                </div>
              </button>
            );
          })}
        </div>
      </StrataPanel>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <StrataPanel title="Typography Scale" subtitle="Archivo + Manrope + IBM Plex Mono">
            <div className="flex flex-col divide-y divide-[var(--strata-border)]">
              <div className="py-3 flex flex-wrap items-baseline justify-between gap-4">
                <span className="font-display text-3xl font-bold tracking-tight text-[var(--strata-ink)]">
                  Display Headline
                </span>
                <span className="font-mono text-xs tabular-nums text-[var(--strata-ink-muted)]">
                  Archivo 700 · 30px / -0.02em
                </span>
              </div>
              <div className="py-3 flex flex-wrap items-baseline justify-between gap-4">
                <span className="font-display text-lg font-semibold tracking-wide text-[var(--strata-ink)]">
                  Section Header Title
                </span>
                <span className="font-mono text-xs tabular-nums text-[var(--strata-ink-muted)]">
                  Archivo 600 · 18px / +0.02em
                </span>
              </div>
              <div className="py-3 flex flex-wrap items-baseline justify-between gap-4">
                <span className="text-sm leading-relaxed text-[var(--strata-ink)]">
                  Body prose and menu descriptions maintain crisp readability.
                </span>
                <span className="font-mono text-xs tabular-nums text-[var(--strata-ink-muted)]">
                  Manrope 400 · 14px / 1.6
                </span>
              </div>
              <div className="py-3 flex flex-wrap items-baseline justify-between gap-4">
                <span className="font-mono text-sm tabular-nums text-[var(--strata-ink)]">
                  0123456789 · 64.00 MB · 140ms
                </span>
                <span className="font-mono text-xs tabular-nums text-[var(--strata-ink-muted)]">
                  IBM Plex Mono · tabular-nums
                </span>
              </div>
            </div>
          </StrataPanel>
        </div>

        <div className="lg:col-span-5">
          <StrataPanel title="Motion Signature Tester" subtitle="cubic-bezier(0.16, 1, 0.3, 1)">
            <div className="flex flex-col gap-4">
              <p className="text-sm text-[var(--strata-ink-muted)] leading-relaxed">
                Every interactive control uses compositor-only <code className="font-mono text-xs">transform: scaleX()</code> and opacity curves settling within 140–180ms.
              </p>
              <div className="border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-[var(--strata-ink-muted)]">
                  <span>Ink Curtain Sweep</span>
                  <span className="font-mono tabular-nums">140ms</span>
                </div>
                <div className="relative h-10 border border-[var(--strata-border)] bg-[var(--strata-bg-panel)] overflow-hidden flex items-center px-3.5">
                  <div
                    className="absolute inset-0 bg-[var(--strata-accent-fill)] origin-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: sweepReplay ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                  <span
                    className={`relative z-10 text-sm font-medium transition-colors duration-150 ${
                      sweepReplay ? 'text-[var(--strata-ink-inverse)]' : 'text-[var(--strata-ink)]'
                    }`}
                  >
                    {sweepReplay ? 'Active Fill State' : 'Resting Surface State'}
                  </span>
                </div>
              </div>
              <StrataButton onClick={() => setSweepReplay((v) => !v)}>
                {sweepReplay ? 'Reset Sweep State' : 'Trigger Ink Sweep'}
              </StrataButton>
            </div>
          </StrataPanel>
        </div>
      </div>
    </div>
  );
}
