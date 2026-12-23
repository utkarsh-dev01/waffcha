import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  isWhatsAppConfigured,
} from '../config/siteConfig';
import { ALL_MENU_ITEMS } from '../data/menuData';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  draftQuantities: Record<string, number>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearDraft: () => void;
}

type OrderMode = 'Pickup' | 'Dine-In';

export function OrderDrawer({
  isOpen,
  onClose,
  draftQuantities,
  onUpdateQuantity,
  onClearDraft,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [orderMode, setOrderMode] = useState<OrderMode>('Pickup');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectedItems = useMemo(() => {
    return ALL_MENU_ITEMS.filter((item) => (draftQuantities[item.id] ?? 0) > 0).map(
      (item) => ({
        item,
        qty: draftQuantities[item.id],
      }),
    );
  }, [draftQuantities]);

  const totalCount = useMemo(
    () => selectedItems.reduce((sum, entry) => sum + entry.qty, 0),
    [selectedItems],
  );

  const formattedMessage = useMemo(() => {
    const lines: string[] = [
      `Hello Waffcha (${SITE_CONFIG.location.cityLine})!`,
      `I'd like to inquire about an order (${orderMode}):`,
      '',
    ];

    if (selectedItems.length > 0) {
      selectedItems.forEach(({ item, qty }) => {
        lines.push(`• ${qty}× ${item.name} (${item.priceLabel})`);
      });
    } else {
      lines.push('• [Please share today’s available menu & prices]');
    }

    if (customerName.trim()) {
      lines.push('', `Name: ${customerName.trim()}`);
    }
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }

    lines.push(
      '',
      'Please confirm availability, prices, and preparation time. Thank you!',
    );
    return lines.join('\n');
  }, [selectedItems, orderMode, customerName, notes]);

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);
  const whatsappReady = isWhatsAppConfigured();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-charcoal/70"
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp order inquiry drawer"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-cream border-l-2 border-charcoal flex flex-col justify-between overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-brand-yellow border-b-2 border-charcoal px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <ShoppingBag className="w-5 h-5 text-charcoal shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-headline text-headline-md text-charcoal leading-tight">
                Order via WhatsApp
              </h2>
              <p className="font-label text-label-sm uppercase tracking-wider text-charcoal/80 tabular-nums">
                {totalCount === 0
                  ? 'Draft your inquiry'
                  : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-charcoal border-2 border-charcoal shadow-[2px_2px_0_#151515] hover:bg-cream transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
          {!whatsappReady && (
            <div className="bg-brand-yellow-soft border-2 border-charcoal rounded-md p-gutter-md text-body-md text-charcoal">
              <strong className="font-label uppercase tracking-wider text-label-sm block mb-1">
                Configurable WhatsApp Number
              </strong>
              <p className="text-[13px] leading-5">
                Add the official café WhatsApp number in{' '}
                <code className="font-mono text-[12px] bg-surface px-1 py-0.5 rounded border border-charcoal/20">
                  src/config/siteConfig.ts
                </code>{' '}
                to send directly. You can still preview, copy, or launch
                WhatsApp below.
              </p>
            </div>
          )}

          {/* Selected items */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
                Your Items
              </span>
              {selectedItems.length > 0 && (
                <button
                  type="button"
                  onClick={onClearDraft}
                  className="inline-flex items-center gap-1 font-label text-label-sm text-charcoal/70 hover:text-charcoal underline"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear all
                </button>
              )}
            </div>

            {selectedItems.length === 0 ? (
              <div className="bg-surface border-2 border-charcoal rounded-md p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                <p className="font-body text-body-md text-on-surface-muted">
                  No items selected yet. Add treats from the menu or send a
                  general WhatsApp inquiry for today&apos;s menu and prices.
                </p>
                <a
                  href="#menu"
                  onClick={onClose}
                  className="font-label text-label-sm uppercase tracking-wider text-cta-teal underline underline-offset-2"
                >
                  Browse Menu
                </a>
              </div>
            ) : (
              <ul className="flex flex-col gap-gutter-sm">
                {selectedItems.map(({ item, qty }) => (
                  <li
                    key={item.id}
                    className="bg-surface border-2 border-charcoal rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-title text-[15px] leading-5 font-bold text-charcoal truncate">
                        {item.name}
                      </p>
                      <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                        {item.priceLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full bg-cream border-2 border-charcoal inline-flex items-center justify-center hover:bg-brand-yellow transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-6 text-center font-label text-label-lg tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full bg-brand-yellow border-2 border-charcoal inline-flex items-center justify-center hover:bg-brand-yellow-soft transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Order preferences */}
          <div className="flex flex-col gap-gutter-md border-t-2 border-outline-soft pt-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
                Order Type
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {(['Pickup', 'Dine-In'] as OrderMode[]).map((mode) => {
                  const active = orderMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setOrderMode(mode)}
                      className={`py-2 px-4 rounded-full border-2 border-charcoal font-label text-label-sm uppercase tracking-wider transition-colors ${
                        active
                          ? 'bg-charcoal text-surface'
                          : 'bg-surface text-charcoal hover:bg-brand-yellow-soft'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
                Your Name (Optional)
              </span>
              <input
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="e.g. Rohan"
                className="w-full rounded-md border-2 border-charcoal bg-surface px-3 py-2 text-body-md text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-brand-teal"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
                Special Notes (Optional)
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Extra drizzle, less sweet, preferred pickup time..."
                className="w-full rounded-md border-2 border-charcoal bg-surface px-3 py-2 text-body-md text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-brand-teal resize-none"
              />
            </label>
          </div>

          {/* Prefilled message preview */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
              Prefilled WhatsApp Message Preview
            </span>
            <pre className="whitespace-pre-wrap break-words font-body text-[13px] leading-5 bg-surface border-2 border-charcoal rounded-md p-gutter-md text-charcoal">
              {formattedMessage}
            </pre>
            <p className="text-[12px] leading-4 text-on-surface-muted">
              Orders are <strong>not</strong> automatically confirmed. Our team
              will confirm prices, availability, and timing once you send the
              message on WhatsApp.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-surface border-t-2 border-charcoal px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal shadow-[3px_3px_0_#151515] hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-state-change whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-label-lg uppercase tracking-wider">
              Send via WhatsApp
            </span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-2.5 rounded-full bg-cream text-charcoal border-2 border-charcoal hover:bg-brand-yellow-soft transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-cta-teal" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-wider">
                  Message Copied
                </span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-wider">
                  Copy Order Message
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
