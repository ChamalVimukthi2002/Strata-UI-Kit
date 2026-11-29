import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Lock, X } from 'lucide-react';
import { strataAudio } from './strataAudio';

/* 0. Signature Pointed Nib Cursor with Two Dots */
export function StrataCursor({
  direction = 'right',
  className = '',
}: {
  direction?: 'right' | 'left';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 22 12"
      fill="currentColor"
      aria-hidden="true"
      className={`w-4 h-2.5 shrink-0 ${direction === 'left' ? 'rotate-180' : ''} ${className}`}
    >
      <circle cx="2.2" cy="3" r="1.35" />
      <circle cx="2.2" cy="9" r="1.35" />
      <path d="M19 6 L5.5 1.6 L8.8 6 L5.5 10.4 Z" />
    </svg>
  );
}

/* 1. Hairline Geometric Divider with Square Anchor Nodes or Dotted 3-Dot Triangle Pattern */
export interface StrataDividerProps {
  className?: string;
  nodes?: 'ends' | 'left' | 'center' | 'dotted';
}

export function StrataDivider({ className = '', nodes = 'ends' }: StrataDividerProps) {
  if (nodes === 'dotted') {
    return (
      <div className={`w-full select-none overflow-hidden ${className}`} aria-hidden="true">
        <div className="h-[2px] w-full bg-[var(--strata-ink)] opacity-75" />
        <div
          className="h-3 w-full opacity-75"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='12' viewBox='0 0 36 12'%3E%3Crect x='14' y='2' width='2.5' height='2.5' fill='%234E4B42'/%3E%3Crect x='20' y='2' width='2.5' height='2.5' fill='%234E4B42'/%3E%3Crect x='17' y='6.5' width='2.5' height='2.5' fill='%234E4B42'/%3E%3Crect x='2' y='0' width='4' height='1.5' fill='%234E4B42'/%3E%3Crect x='30' y='0' width='4' height='1.5' fill='%234E4B42'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat-x',
            backgroundPosition: 'left top',
          }}
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center w-full select-none ${className}`} aria-hidden="true">
      {(nodes === 'ends' || nodes === 'left') && (
        <span className="w-1.5 h-1.5 bg-[var(--strata-ink)] shrink-0" />
      )}
      <div className="flex-1 flex flex-col gap-[2px] mx-1">
        <div className="h-[1px] w-full bg-[var(--strata-ink)] opacity-45" />
        <div className="h-[1px] w-full bg-[var(--strata-ink)] opacity-20" />
      </div>
      {nodes === 'center' && (
        <span className="w-2 h-2 bg-[var(--strata-ink)] rotate-45 mx-1 shrink-0" />
      )}
      {nodes === 'center' && (
        <div className="flex-1 flex flex-col gap-[2px] mx-1">
          <div className="h-[1px] w-full bg-[var(--strata-ink)] opacity-45" />
          <div className="h-[1px] w-full bg-[var(--strata-ink)] opacity-20" />
        </div>
      )}
      {nodes === 'ends' && (
        <span className="w-1.5 h-1.5 bg-[var(--strata-ink)] shrink-0" />
      )}
    </div>
  );
}

/* 2. Tactical Flat Panel Container */
export interface StrataPanelProps {
  title?: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  surface?: 'elevated' | 'panel' | 'transparent';
}

export function StrataPanel({
  title,
  subtitle,
  rightSlot,
  children,
  className = '',
  surface = 'panel',
}: StrataPanelProps) {
  const bgClass =
    surface === 'elevated'
      ? 'bg-[var(--strata-bg-elevated)]'
      : surface === 'transparent'
        ? 'bg-transparent'
        : 'bg-[var(--strata-bg-panel)]';

  return (
    <section
      className={`border border-[var(--strata-border)] ${bgClass} ${className}`}
    >
      {(title || rightSlot) && (
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-[var(--strata-border)] bg-[var(--strata-bg-elevated)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 bg-[var(--strata-ink)] shrink-0" aria-hidden="true" />
            <h3 className="font-display text-sm font-semibold tracking-wide text-[var(--strata-ink)] truncate">
              {title}
            </h3>
            {subtitle && (
              <span className="text-xs text-[var(--strata-ink-muted)] truncate hidden sm:inline">
                / {subtitle}
              </span>
            )}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

/* 3. Ink-Sweep Tactical Button */
export interface StrataButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md';
  showMarker?: boolean;
}

export function StrataButton({
  variant = 'secondary',
  size = 'md',
  showMarker = true,
  className = '',
  children,
  onMouseEnter,
  onClick,
  disabled,
  ...props
}: StrataButtonProps) {
  const sizeClass = size === 'sm' ? 'min-h-[36px] px-3.5 py-1.5 text-xs' : 'min-h-[42px] px-5 py-2.5 text-sm';

  const variantClass =
    variant === 'primary'
      ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)] border border-[var(--strata-border-strong)] hover:opacity-90'
      : variant === 'danger'
        ? 'strata-sweep bg-[var(--strata-bg-elevated)] text-[var(--strata-danger)] border border-[var(--strata-danger)] [--strata-accent-fill:var(--strata-danger)]'
        : variant === 'ghost'
          ? 'strata-sweep bg-transparent text-[var(--strata-ink)] border border-transparent hover:border-[var(--strata-border)]'
          : 'strata-sweep bg-[var(--strata-bg-elevated)] text-[var(--strata-ink)] border border-[var(--strata-border)]';

  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={(e) => {
        if (!disabled) strataAudio.playHover();
        onMouseEnter?.(e);
      }}
      onClick={(e) => {
        if (!disabled) {
          variant === 'danger' ? strataAudio.playAlert() : strataAudio.playSelect();
        }
        onClick?.(e);
      }}
      className={`group inline-flex items-center justify-center gap-2.5 font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--strata-ink)] disabled:opacity-45 disabled:pointer-events-none cursor-pointer ${sizeClass} ${variantClass} ${className}`}
      {...props}
    >
      {showMarker && variant !== 'primary' && (
        <span
          className="w-2 h-2 bg-current opacity-65 group-hover:opacity-100 transition-opacity shrink-0"
          aria-hidden="true"
        />
      )}
      <span className="inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

/* 4. Interactive Vertical Reticle Menu List (Keyboard + Pointer) */
export interface StrataMenuItem {
  id: string;
  label: string;
  meta?: string;
  disabled?: boolean;
}

export interface StrataMenuListProps {
  items: StrataMenuItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function StrataMenuList({
  items,
  activeId,
  onSelect,
  ariaLabel = 'Tactical Menu',
  className = '',
}: StrataMenuListProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = items[(idx + 1) % items.length];
      if (next && !next.disabled) {
        strataAudio.playHover();
        onSelect(next.id);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = items[(idx - 1 + items.length) % items.length];
      if (prev && !prev.disabled) {
        strataAudio.playHover();
        onSelect(prev.id);
      }
    }
  };

  return (
    <div role="listbox" aria-label={ariaLabel} className={`flex flex-col gap-1 ${className}`}>
      {items.map((item, idx) => {
        const isActive = item.id === activeId;
        const isHighlighted = hoveredId === item.id || isActive;

        return (
          <div
            key={item.id}
            className={`py-[2px] border-y transition-colors duration-150 ${
              isHighlighted ? 'border-[var(--strata-border-strong)]' : 'border-transparent'
            }`}
          >
            <button
              type="button"
              role="option"
              aria-selected={isActive}
              disabled={item.disabled}
              data-active={isActive ? 'true' : 'false'}
              onMouseEnter={() => {
                if (!item.disabled) {
                  setHoveredId(item.id);
                  strataAudio.playHover();
                }
              }}
              onMouseLeave={() => setHoveredId(null)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onClick={() => {
                if (!item.disabled) {
                  strataAudio.playSelect();
                  onSelect(item.id);
                }
              }}
              className="strata-sweep relative flex items-center justify-between gap-4 w-full min-h-[38px] px-3 py-1.5 text-left border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] text-[var(--strata-ink)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--strata-ink)] disabled:opacity-40 cursor-pointer"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="relative w-4 h-3 flex items-center justify-center shrink-0">
                  {isHighlighted ? (
                    <motion.span
                      layoutId={`cursor-${ariaLabel}`}
                      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center justify-center"
                    >
                      <StrataCursor direction="right" />
                    </motion.span>
                  ) : (
                    <span className="w-2 h-2 bg-current opacity-65" />
                  )}
                </span>
                <span className="text-sm font-medium tracking-wide truncate">{item.label}</span>
              </span>
              {item.meta && (
                <span className="font-mono text-xs tabular-nums opacity-75 shrink-0">
                  {item.meta}
                </span>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* 5. Segmented Horizontal Tab Bar */
export interface StrataTabItem {
  id: string;
  label: string;
}

export interface StrataTabsProps {
  tabs: StrataTabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function StrataTabs({ tabs, activeTab, onChange, className = '' }: StrataTabsProps) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap items-center border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] p-1 gap-1 ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onMouseEnter={() => strataAudio.playHover()}
            onClick={() => {
              strataAudio.playSelect();
              onChange(tab.id);
            }}
            className={`relative flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--strata-ink)] cursor-pointer ${
              active
                ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]'
                : 'text-[var(--strata-ink)] hover:bg-[var(--strata-bg-hover)]'
            }`}
          >
            <span
              className={`w-2 h-2 shrink-0 ${active ? 'bg-[var(--strata-ink-inverse)]' : 'bg-[var(--strata-ink)] opacity-60'}`}
              aria-hidden="true"
            />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* 6. Centered Increment / Decrement Value Stepper Menu */
export interface StrataQuantityStepperProps {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  unitPrice?: number;
  priceSuffix?: string;
  onChange: (value: number) => void;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmLabel?: string;
  className?: string;
}

export function StrataQuantityStepper({
  label = 'Quantity',
  value,
  min = 0,
  max = 99,
  step = 1,
  unit = '',
  unitPrice,
  priceSuffix = 'CR',
  onChange,
  onConfirm,
  onCancel,
  confirmLabel = 'Confirm',
  className = '',
}: StrataQuantityStepperProps) {
  const adjust = (delta: number) => {
    const next = Math.max(min, Math.min(max, value + delta));
    if (next !== value) {
      strataAudio.playHover();
      onChange(next);
    } else {
      strataAudio.playAlert();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const mult = e.shiftKey ? 10 : 1;
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      adjust(step * mult);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      adjust(-step * mult);
    } else if (e.key === 'Enter' && onConfirm) {
      e.preventDefault();
      strataAudio.playSelect();
      onConfirm();
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${label} selector`}
      className={`inline-flex flex-col border border-[var(--strata-border-strong)] bg-[var(--strata-bg-panel)] shadow-[4px_4px_0_var(--strata-shadow)] p-3.5 min-w-[176px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--strata-ink)] select-none ${className}`}
    >
      <div className="text-center text-xs font-medium tracking-wide text-[var(--strata-ink)] pb-2">
        {label}
      </div>

      {/* Increment Button */}
      <div className="flex items-center justify-center pb-1">
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={(e) => adjust(step * (e.shiftKey ? 10 : 1))}
          className="px-4 py-1 text-[var(--strata-ink)] hover:bg-[var(--strata-bg-hover)] disabled:opacity-30 transition-colors cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>

      {/* Centered Value Box */}
      <div className="flex items-center justify-center">
        <div className="min-w-[84px] px-3 py-1.5 bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)] text-center font-mono text-sm font-semibold tabular-nums">
          {value}{unit ? ` ${unit}` : ''}
        </div>
      </div>

      {/* Decrement Button */}
      <div className="flex items-center justify-center pt-1 pb-2">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={(e) => adjust(-step * (e.shiftKey ? 10 : 1))}
          className="px-4 py-1 text-[var(--strata-ink)] hover:bg-[var(--strata-bg-hover)] disabled:opacity-30 transition-colors cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Optional Total Calculation Readout */}
      {typeof unitPrice === 'number' && (
        <div className="border-t border-[var(--strata-border)] pt-2 mt-1 flex flex-col items-center gap-0.5">
          <span className="text-[11px] text-[var(--strata-ink-muted)]">Total</span>
          <span className="font-mono text-sm font-semibold tabular-nums text-[var(--strata-ink)]">
            {(value * unitPrice).toLocaleString()} {priceSuffix}
          </span>
        </div>
      )}

      {/* Optional Confirm / Cancel Footer */}
      {(onConfirm || onCancel) && (
        <div className="border-t border-[var(--strata-border)] pt-2.5 mt-2.5 flex items-center justify-center gap-2">
          {onCancel && (
            <StrataButton size="sm" showMarker={false} onClick={onCancel}>
              Cancel
            </StrataButton>
          )}
          {onConfirm && (
            <StrataButton variant="primary" size="sm" onClick={onConfirm}>
              {confirmLabel}
            </StrataButton>
          )}
        </div>
      )}
    </div>
  );
}

/* 7. Vertical Memory Storage Stack Allocator Primitive */
export interface StrataStackBlock {
  id: string;
  label: string;
  cost: number;
  tone?: 'core' | 'attack' | 'support' | 'system';
  locked?: boolean;
}

export interface StrataMemoryStackProps {
  blocks: StrataStackBlock[];
  totalCapacity: number;
  unlockedCapacity: number;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  heightPx?: number;
}

const STACK_TONES: Record<NonNullable<StrataStackBlock['tone']>, string> = {
  core: 'bg-[#5E594E] text-[#DAD4BB]',
  attack: 'bg-[#A68173] text-[#1C1B18]',
  support: 'bg-[#948D75] text-[#1C1B18]',
  system: 'bg-[#C9C19E] text-[#4E4B42]',
};

export function StrataMemoryStack({
  blocks,
  totalCapacity,
  unlockedCapacity,
  selectedId,
  onSelect,
  heightPx = 360,
}: StrataMemoryStackProps) {
  const used = blocks.reduce((acc, b) => acc + b.cost, 0);
  const free = Math.max(0, unlockedCapacity - used);
  const locked = Math.max(0, totalCapacity - unlockedCapacity);

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <div className="flex items-center justify-between w-full text-xs">
        <span className="text-[var(--strata-ink-muted)]">Memory Stack</span>
        <span className="font-mono tabular-nums font-semibold text-[var(--strata-ink)]">
          {used} / {unlockedCapacity}
        </span>
      </div>

      <div
        className="relative w-40 border border-[var(--strata-border-strong)] bg-[var(--strata-bg-elevated)] p-1 flex flex-col gap-[2px]"
        style={{ height: `${heightPx}px` }}
      >
        {/* Equipped Memory Slices */}
        {blocks.map((block) => {
          const pct = (block.cost / totalCapacity) * 100;
          const isSelected = block.id === selectedId;
          const toneClass = STACK_TONES[block.tone ?? 'system'];

          return (
            <button
              key={block.id}
              type="button"
              onMouseEnter={() => strataAudio.playHover()}
              onClick={() => {
                strataAudio.playSelect();
                onSelect?.(block.id);
              }}
              title={`${block.label} (${block.cost} slots)`}
              style={{ height: `${Math.max(pct, 4)}%` }}
              className={`relative w-full border border-[var(--strata-ink)]/40 transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-between px-2 text-[10px] font-mono tabular-nums cursor-pointer ${toneClass} ${
                isSelected ? 'scale-x-[1.14] z-10 ring-1 ring-[var(--strata-ink)] shadow-sm' : 'hover:scale-x-[1.06]'
              }`}
            >
              {isSelected && (
                <StrataCursor
                  direction="right"
                  className="absolute -left-6 text-[var(--strata-ink)]"
                />
              )}
              <span className="truncate">{block.label}</span>
              <span className="shrink-0 opacity-80">[{block.cost}]</span>
            </button>
          );
        })}

        {/* Free Unallocated Memory */}
        {free > 0 && (
          <div
            style={{ height: `${(free / totalCapacity) * 100}%` }}
            className="w-full border border-dashed border-[var(--strata-border)] bg-[var(--strata-bg)]/50 flex items-center justify-center text-[10px] font-mono tabular-nums text-[var(--strata-ink-muted)]"
          >
            {free >= 6 ? `Free (${free})` : ''}
          </div>
        )}

        {/* Locked Capacity Region */}
        {locked > 0 && (
          <div
            style={{ height: `${(locked / totalCapacity) * 100}%` }}
            className="mt-auto w-full bg-[#4E4B42] text-[#DAD4BB] flex items-center justify-center gap-1.5 text-[10px] font-mono tabular-nums"
          >
            <Lock className="w-3.5 h-3.5 opacity-80" />
            <span>{locked} Locked</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* 8. Segmented Block Progress / Resource Bar */
export interface StrataSegmentedBarProps {
  label: string;
  value: number;
  max?: number;
  segments?: number;
  unit?: string;
  tone?: 'default' | 'nominal' | 'warning' | 'danger';
}

export function StrataSegmentedBar({
  label,
  value,
  max = 100,
  segments = 20,
  unit = '%',
  tone = 'default',
}: StrataSegmentedBarProps) {
  const clamped = Math.max(0, Math.min(value, max));
  const ratio = max > 0 ? clamped / max : 0;
  const activeCount = Math.round(ratio * segments);

  const fillColor =
    tone === 'danger'
      ? 'bg-[var(--strata-danger)]'
      : tone === 'warning'
        ? 'bg-[var(--strata-warning)]'
        : tone === 'nominal'
          ? 'bg-[var(--strata-nominal)]'
          : 'bg-[var(--strata-ink)]';

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-4 text-xs">
        <span className="font-medium text-[var(--strata-ink)]">{label}</span>
        <span className="font-mono tabular-nums text-[var(--strata-ink-muted)]">
          {clamped}{unit !== '%' ? ` / ${max} ${unit}` : '%'}
        </span>
      </div>
      <div
        className="grid gap-[3px] p-1 border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)]"
        style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        {Array.from({ length: segments }).map((_, idx) => {
          const filled = idx < activeCount;
          return (
            <span
              key={idx}
              className={`h-2.5 transition-colors duration-150 ${
                filled ? fillColor : 'bg-[var(--strata-border)] opacity-35'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

/* 9. Tactical Input Field */
export interface StrataInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export function StrataInput({ label, hint, className = '', id, ...props }: StrataInputProps) {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-xs font-medium text-[var(--strata-ink)]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className="min-h-[40px] px-3.5 py-2 text-sm bg-[var(--strata-bg-elevated)] text-[var(--strata-ink)] border border-[var(--strata-border)] placeholder:text-[var(--strata-ink-muted)] focus:outline-none focus:border-[var(--strata-border-strong)] focus:bg-[var(--strata-bg-panel)] transition-colors"
        {...props}
      />
      {hint && <span className="text-xs text-[var(--strata-ink-muted)]">{hint}</span>}
    </div>
  );
}

/* 10. Mechanical Square Toggle Switch */
export interface StrataToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}

export function StrataToggle({ label, checked, onChange, description }: StrataToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onMouseEnter={() => strataAudio.playHover()}
      onClick={() => {
        strataAudio.playSelect();
        onChange(!checked);
      }}
      className="flex items-center justify-between gap-4 w-full min-h-[44px] px-3.5 py-2 border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] hover:border-[var(--strata-border-strong)] transition-colors text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--strata-ink)]"
    >
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--strata-ink)]">{label}</div>
        {description && (
          <div className="text-xs text-[var(--strata-ink-muted)] truncate">{description}</div>
        )}
      </div>
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="font-mono text-xs tabular-nums text-[var(--strata-ink-muted)]">
          {checked ? 'Active' : 'Off'}
        </span>
        <div
          className={`relative w-10 h-5 border transition-colors ${
            checked
              ? 'border-[var(--strata-border-strong)] bg-[var(--strata-accent-fill)]'
              : 'border-[var(--strata-border)] bg-[var(--strata-bg)]'
          }`}
        >
          <span
            className={`absolute top-[2px] w-3.5 h-3.5 transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              checked
                ? 'translate-x-[21px] bg-[var(--strata-ink-inverse)]'
                : 'translate-x-[2px] bg-[var(--strata-ink)] opacity-60'
            }`}
          />
        </div>
      </div>
    </button>
  );
}

/* 11. Stepped Tactical Range Slider */
export interface StrataSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export function StrataSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: StrataSliderProps) {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4 text-xs">
        <span className="font-medium text-[var(--strata-ink)]">{label}</span>
        <span className="font-mono tabular-nums text-[var(--strata-ink)]">
          {value}{unit}
        </span>
      </div>
      <div className="relative h-6 flex items-center">
        <div className="w-full h-1.5 bg-[var(--strata-bg-elevated)] border border-[var(--strata-border)] overflow-hidden">
          <div
            className="h-full bg-[var(--strata-ink)] transition-all duration-100"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div
          className="pointer-events-none absolute w-3 h-4 bg-[var(--strata-accent-fill)] border border-[var(--strata-bg)]"
          style={{ left: `calc(${pct}% - 6px)` }}
        />
      </div>
    </div>
  );
}

/* 12. High-Density Tabular Data Table */
export interface StrataColumn<T> {
  key: keyof T & string;
  header: string;
  align?: 'left' | 'right';
  render?: (row: T) => React.ReactNode;
}

export interface StrataDataTableProps<T extends { id: string }> {
  columns: StrataColumn<T>[];
  rows: T[];
  selectedId?: string;
  onRowClick?: (row: T) => void;
}

export function StrataDataTable<T extends { id: string }>({
  columns,
  rows,
  selectedId,
  onRowClick,
}: StrataDataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  const sortedRows = React.useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a, b) => {
      const av = a[sortKey as keyof T];
      const bv = b[sortKey as keyof T];
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortAsc ? av - bv : bv - av;
      }
      return sortAsc
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [rows, sortKey, sortAsc]);

  const toggleSort = (key: string) => {
    strataAudio.playHover();
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="w-full overflow-x-auto border border-[var(--strata-border)] bg-[var(--strata-bg-panel)]">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-[var(--strata-border)] bg-[var(--strata-bg-elevated)]">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-2.5 font-display text-xs font-semibold tracking-wide text-[var(--strata-ink-muted)] ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleSort(col.key)}
                  className={`inline-flex items-center gap-1 hover:text-[var(--strata-ink)] cursor-pointer ${
                    col.align === 'right' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <span>{col.header}</span>
                  {sortKey === col.key &&
                    (sortAsc ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />)}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--strata-border)]">
          {sortedRows.map((row) => {
            const selected = row.id === selectedId;
            return (
              <tr
                key={row.id}
                onClick={() => {
                  if (onRowClick) {
                    strataAudio.playSelect();
                    onRowClick(row);
                  }
                }}
                className={`transition-colors duration-100 ${
                  onRowClick ? 'cursor-pointer' : ''
                } ${
                  selected
                    ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]'
                    : 'hover:bg-[var(--strata-bg-hover)] text-[var(--strata-ink)]'
                }`}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-4 py-2.5 tabular-nums ${
                      col.align === 'right' ? 'text-right font-mono text-xs' : 'text-left'
                    }`}
                  >
                    {col.render ? col.render(row) : String(row[col.key])}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* 13. Tactical Confirmation Modal */
export interface StrataModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'default' | 'danger';
  onConfirm: () => void;
  onClose: () => void;
  children?: React.ReactNode;
}

export function StrataModal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'default',
  onConfirm,
  onClose,
  children,
}: StrataModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        strataAudio.playBack();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="strata-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => {
              strataAudio.playBack();
              onClose();
            }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md border border-[var(--strata-border-strong)] bg-[var(--strata-bg-panel)] shadow-[0_16px_40px_var(--strata-shadow)]"
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 bg-current" aria-hidden="true" />
                <h3 id="strata-modal-title" className="font-display text-sm font-semibold tracking-wide">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  strataAudio.playBack();
                  onClose();
                }}
                aria-label="Close dialog"
                className="p-1 hover:opacity-75 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <p className="text-sm leading-relaxed text-[var(--strata-ink)]">{description}</p>
              {children}
              <StrataDivider nodes="ends" />
              <div className="flex items-center justify-end gap-3">
                <StrataButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    strataAudio.playBack();
                    onClose();
                  }}
                >
                  {cancelLabel}
                </StrataButton>
                <StrataButton
                  variant={tone === 'danger' ? 'danger' : 'primary'}
                  size="sm"
                  onClick={onConfirm}
                >
                  {confirmLabel}
                </StrataButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 14. Pure Inline SVG Concentric Geometric Reticle */
export function StrataReticle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="120" cy="120" r="106" stroke="currentColor" strokeWidth="1" strokeOpacity="0.22" />
      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" strokeOpacity="0.28" />
      <circle cx="120" cy="120" r="46" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
      <line x1="120" y1="6" x2="120" y2="34" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <line x1="120" y1="206" x2="120" y2="234" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <line x1="6" y1="120" x2="34" y2="120" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <line x1="206" y1="120" x2="234" y2="120" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
      <rect x="117" y="117" width="6" height="6" fill="currentColor" fillOpacity="0.35" />
      <path d="M 120 14 L 126 22 L 114 22 Z" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}

/* 15. Strata System Boot / Loading Screen */
export const DEFAULT_BOOT_LINES = [
  'Commencing System Check',
  'Memory Unit: Nominal',
  'Initializing Telemetry Log',
  'Loading Spatial Grid Data',
  'Core Integrity: Nominal',
  'Auxiliary Reserve: 100%',
  'Thermal Envelope: Normal',
  'Bus Pressure Telemetry: Normal',
  'Activating Transponder',
  'Activating Control Matrix',
  'Calibrating Telemetry Link',
  'Mounting Module Stack',
  'Activating Stabilizer Array',
  'Activating Environmental Sensors',
  'Hardware Authentication: Complete',
  'Module Status: Nominal',
  'All Subsystems Nominal',
  'System Ready',
];

export interface StrataBootScreenProps {
  title?: string;
  subtitle?: string;
  lines?: string[];
  lineDelayMs?: number;
  replayKey?: number;
  fullscreen?: boolean;
  onComplete?: () => void;
  onDismiss?: () => void;
}

export function StrataBootScreen({
  title = 'LOADING',
  subtitle = 'BOOTING SYSTEM...',
  lines = DEFAULT_BOOT_LINES,
  lineDelayMs = 70,
  replayKey = 0,
  fullscreen = false,
  onComplete,
  onDismiss,
}: StrataBootScreenProps) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= lines.length) {
        window.clearInterval(timer);
        onComplete?.();
      }
    }, lineDelayMs);
    return () => window.clearInterval(timer);
  }, [lines, lineDelayMs, replayKey, onComplete]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        strataAudio.playSelect();
        onDismiss?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen, onDismiss]);

  const isDone = visibleCount >= lines.length;

  return (
    <div
      className={`${
        fullscreen ? 'fixed inset-0 z-50 min-h-screen' : 'relative min-h-[460px]'
      } bg-[#13120F] text-[#E6E0C8] p-6 sm:p-10 flex flex-col justify-between overflow-hidden select-none`}
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(230,224,200,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,224,200,0.035) 1px, transparent 1px)',
        backgroundSize: '4px 4px',
      }}
    >
      {/* Subtle Geometric Concentric Reticle & STRATA Watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.14]"
        aria-hidden="true"
      >
        <div className="flex items-center gap-6 px-6">
          <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28 text-[#DAD4BB]" fill="none">
            <circle cx="60" cy="60" r="48" stroke="currentColor" strokeWidth="1.5" strokeDasharray="10 6" />
            <circle cx="60" cy="60" r="32" stroke="currentColor" strokeWidth="1.2" />
            <polygon points="60,18 96,60 60,102 24,60" stroke="currentColor" strokeWidth="1.2" />
            <rect x="55" y="55" width="10" height="10" fill="currentColor" />
            <line x1="60" y1="4" x2="60" y2="20" stroke="currentColor" strokeWidth="1.5" />
            <line x1="60" y1="100" x2="60" y2="116" stroke="currentColor" strokeWidth="1.5" />
            <line x1="4" y1="60" x2="20" y2="60" stroke="currentColor" strokeWidth="1.5" />
            <line x1="100" y1="60" x2="116" y2="60" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <div className="flex flex-col">
            <span className="font-display text-5xl sm:text-7xl font-normal tracking-[0.18em] text-[#DAD4BB]">
              STRATA
            </span>
            <span className="font-display text-xs sm:text-sm tracking-[0.22em] text-[#DAD4BB] mt-1">
              Tactical Interface Architecture
            </span>
          </div>
        </div>
      </div>

      {/* Top Row: LOADING - BOOTING SYSTEM... + Spinning Concentric Ring */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span
            className="font-display text-2xl sm:text-3xl font-medium tracking-[0.16em] text-[#EFEAD6]"
            style={{
              textShadow: '-1px 0 rgba(210, 75, 65, 0.55), 1px 0 rgba(100, 195, 200, 0.45)',
            }}
          >
            {title}
          </span>
          <span className="font-mono text-xs sm:text-sm tracking-[0.14em] text-[#D7D1BA]">
            - {subtitle}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {!isDone && (
            <svg
              viewBox="0 0 36 36"
              className="w-7 h-7 text-[#E6E0C8] animate-spin"
              style={{ animationDuration: '2.4s' }}
              aria-label="Booting"
            >
              <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="62 24" />
              <circle cx="18" cy="18" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="36 18" />
              <circle cx="18" cy="18" r="3" fill="currentColor" opacity="0.8" />
            </svg>
          )}
          {onDismiss && (
            <button
              type="button"
              onClick={() => {
                strataAudio.playSelect();
                onDismiss();
              }}
              className="px-3 py-1.5 border border-[#DAD4BB]/40 text-xs font-mono text-[#DAD4BB] hover:bg-[#DAD4BB] hover:text-[#13120F] transition-colors cursor-pointer"
            >
              {isDone ? 'Continue' : 'Skip'}
            </button>
          )}
        </div>
      </div>

      {/* Sequential Diagnostic Boot Log */}
      <div className="relative z-10 mt-6 flex flex-col gap-1.5 font-mono text-xs sm:text-sm tracking-wide">
        {lines.slice(0, visibleCount).map((line, i) => (
          <div key={`${i}-${line}`} className="text-[#E6E0C8]/92">
            {line}
          </div>
        ))}
        {!isDone && (
          <span className="inline-block w-2 h-4 bg-[#E6E0C8] animate-pulse mt-1" aria-hidden="true" />
        )}
      </div>

      {/* Bottom Status */}
      <div className="relative z-10 pt-6 flex items-center justify-between text-xs font-mono text-[#A8A28A]">
        <span>
          {isDone ? 'Sequence Complete · Ready' : `Initializing (${visibleCount}/${lines.length})`}
        </span>
        {fullscreen && <span>Press Enter or Esc to exit</span>}
      </div>
    </div>
  );
}
