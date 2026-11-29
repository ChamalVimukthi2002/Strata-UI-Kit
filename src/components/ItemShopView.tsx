import React, { useState } from 'react';
import { StrataCursor, StrataPanel, StrataQuantityStepper } from '../kit/StrataPrimitives';
import { strataAudio } from '../kit/strataAudio';

interface SupplyItem {
  id: string;
  name: string;
  price: number;
  held: number;
  description: string;
}

const INITIAL_SUPPLY_ITEMS: SupplyItem[] = [
  { id: 'small', name: 'Repair Cell (S)', price: 150, held: 13, description: 'Restores 25% of maximum core integrity.' },
  { id: 'medium', name: 'Repair Cell (M)', price: 300, held: 19, description: 'Restores 50% of maximum core integrity.' },
  { id: 'large', name: 'Repair Cell (L)', price: 600, held: 0, description: 'Restores 100% of maximum core integrity.' },
  { id: 'optical', name: 'Optical Filter', price: 200, held: 0, description: 'Clears visual sensor interference.' },
  { id: 'audio', name: 'Audio Stabilizer', price: 200, held: 1, description: 'Clears acoustic telemetry disruption.' },
  { id: 'booster-s', name: 'Actuator Boost (S)', price: 150, held: 1, description: 'Temporarily increases close-range output.' },
];

export function ItemShopView() {
  const [credits, setCredits] = useState(5323);
  const [items, setItems] = useState(INITIAL_SUPPLY_ITEMS);
  const [selectedId, setSelectedId] = useState('large');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState<string | null>(null);

  const selectedItem = items.find((i) => i.id === selectedId) ?? items[0];
  const maxAffordable = Math.max(1, Math.min(99 - selectedItem.held, Math.floor(credits / selectedItem.price)));

  const handlePurchase = () => {
    const cost = quantity * selectedItem.price;
    if (cost > credits || quantity <= 0) {
      strataAudio.playAlert();
      setNotice('Insufficient Credits (CR) for this quantity.');
      return;
    }
    strataAudio.playSelect();
    setCredits((c) => c - cost);
    setItems((prev) =>
      prev.map((item) => (item.id === selectedItem.id ? { ...item, held: item.held + quantity } : item))
    );
    setNotice(`Acquired ${quantity} × ${selectedItem.name} for ${cost.toLocaleString()} CR.`);
    setQuantity(1);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[var(--strata-border)]">
        <span className="font-display text-lg font-bold tracking-wide text-[var(--strata-ink)]">
          Supply Depot — Acquire
        </span>
        <div className="px-4 py-1.5 border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] font-mono text-sm tabular-nums text-[var(--strata-ink)]">
          Credits (CR) : <span className="font-semibold">{credits.toLocaleString()} CR</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Item List */}
        <div className="lg:col-span-6 border border-[var(--strata-border)] bg-[var(--strata-bg-elevated)] p-2 flex flex-col gap-1">
          {items.map((item) => {
            const active = item.id === selectedId;
            const highlighted = active || hoveredId === item.id;
            return (
              <div
                key={item.id}
                className={`py-[2px] border-y transition-colors duration-100 ${
                  highlighted ? 'border-[var(--strata-border-strong)]' : 'border-transparent'
                }`}
              >
                <button
                  type="button"
                  data-active={active ? 'true' : 'false'}
                  onMouseEnter={() => {
                    setHoveredId(item.id);
                    strataAudio.playHover();
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => {
                    strataAudio.playSelect();
                    setSelectedId(item.id);
                    setQuantity(1);
                    setNotice(null);
                  }}
                  className={`strata-sweep flex items-center justify-between gap-4 w-full px-3 py-2 text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--strata-accent-fill)] text-[var(--strata-ink-inverse)]'
                      : 'text-[var(--strata-ink)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    {highlighted ? (
                      <StrataCursor direction="right" className="w-3.5 h-2" />
                    ) : (
                      <span className="w-2 h-2 bg-current opacity-65 shrink-0" />
                    )}
                    <span className="font-medium truncate">{item.name}</span>
                  </span>
                  <span className="flex items-center gap-6 font-mono text-xs tabular-nums shrink-0">
                    <span>{item.held}</span>
                    <span className="w-16 text-right">{item.price} CR</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Center Floating Quantity Increment/Decrement Menu + Right Item Card */}
        <div className="lg:col-span-6 flex flex-col sm:flex-row items-start gap-5">
          <StrataQuantityStepper
            label="Quantity"
            value={quantity}
            min={1}
            max={maxAffordable}
            unitPrice={selectedItem.price}
            priceSuffix="CR"
            onChange={setQuantity}
            onConfirm={handlePurchase}
            confirmLabel="Confirm"
          />

          <StrataPanel title={selectedItem.name} surface="elevated" className="flex-1 w-full">
            <div className="flex flex-col gap-4">
              <p className="text-sm text-[var(--strata-ink)] leading-relaxed">
                {selectedItem.description}
              </p>
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[var(--strata-ink-muted)] pt-2 border-t border-[var(--strata-border)]">
                <span>Unit Price: {selectedItem.price} CR</span>
                <span>In Stock: {selectedItem.held}/99</span>
              </div>
              {notice && (
                <div className="px-3 py-2 border border-[var(--strata-border)] bg-[var(--strata-bg-panel)] text-xs text-[var(--strata-ink)]">
                  {notice}
                </div>
              )}
            </div>
          </StrataPanel>
        </div>
      </div>
    </div>
  );
}
