import { Minus, Plus } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import {
  MENU_CATEGORIES,
  MENU_FILTERS,
  type MenuCategory,
  type MenuFilterId,
} from '../data/menuData';

interface MenuSectionProps {
  activeFilter: MenuFilterId;
  onFilterChange: (filter: MenuFilterId) => void;
  draftQuantities: Record<string, number>;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

const CARD_TONE_CLASSES: Record<
  MenuCategory['cardTone'],
  {
    article: string;
    divider: string;
    kicker: string;
    muted: string;
    badge: string;
    price: string;
  }
> = {
  white: {
    article: 'bg-surface text-charcoal',
    divider: 'border-outline-soft',
    kicker: 'text-charcoal/70',
    muted: 'text-on-surface-muted',
    badge: 'bg-brand-yellow text-charcoal border border-charcoal',
    price: 'text-charcoal/70',
  },
  peach: {
    article: 'bg-peach-soft text-charcoal',
    divider: 'border-charcoal/20',
    kicker: 'text-charcoal/75',
    muted: 'text-on-surface-muted',
    badge: 'bg-brand-peach text-charcoal border border-charcoal',
    price: 'text-charcoal/80',
  },
  teal: {
    article: 'bg-teal-soft text-charcoal',
    divider: 'border-charcoal/20',
    kicker: 'text-cta-teal',
    muted: 'text-on-surface-muted',
    badge: 'bg-cta-teal text-on-cta-teal border border-charcoal',
    price: 'text-cta-teal',
  },
  yellow: {
    article: 'bg-brand-yellow text-charcoal',
    divider: 'border-charcoal/25',
    kicker: 'text-charcoal',
    muted: 'text-charcoal/85',
    badge: 'bg-surface text-charcoal border border-charcoal',
    price: 'text-charcoal',
  },
};

export function MenuSection({
  activeFilter,
  onFilterChange,
  draftQuantities,
  onUpdateQuantity,
}: MenuSectionProps) {
  const visibleCategories =
    activeFilter === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="menu"
      className="bg-cream text-charcoal py-section px-gutter-md md:px-gutter-xl border-b-2 border-charcoal"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end mb-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-editorial italic text-editorial-italic text-cta-teal">
              Crafted fresh to order
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase tracking-tight">
              THE WAFFCHA MENU
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Six joyful dessert categories—from crisp Belgian waffles and
              fluffy pancakes to waffle sandwiches, lollies, sundaes, and
              chilled shakes. Tap any sample slot to add it to your WhatsApp
              inquiry draft; official item names and prices will be updated
              shortly.
            </p>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_FILTERS.map((filter) => {
            const selected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onFilterChange(filter.id)}
                className={`px-gutter-lg py-gutter-sm rounded-full border-2 border-charcoal font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  selected
                    ? 'bg-charcoal text-surface'
                    : 'bg-surface text-charcoal hover:bg-brand-yellow'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {visibleCategories.map((category) => {
            const tone = CARD_TONE_CLASSES[category.cardTone];
            const isWide = Boolean(category.featuredWide);
            const imageOnRight = category.imagePosition === 'right';

            if (isWide) {
              return (
                <article
                  key={category.id}
                  className={`md:col-span-2 ${tone.article} border-2 border-charcoal rounded-lg overflow-hidden shadow-[6px_6px_0_#151515] grid grid-cols-1 lg:grid-cols-12`}
                >
                  <div
                    className={`lg:col-span-7 overflow-hidden border-b-2 lg:border-b-0 border-charcoal ${
                      imageOnRight
                        ? 'lg:border-l-2 order-1 lg:order-2'
                        : 'lg:border-r-2'
                    }`}
                  >
                    <SafeImage
                      src={category.image}
                      alt={category.imageAlt}
                      fallbackLabel={category.label}
                      className="w-full h-full min-h-[260px] object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                    />
                  </div>
                  <div
                    className={`lg:col-span-5 p-gutter-xl flex flex-col justify-between gap-gutter-lg ${
                      imageOnRight ? 'order-2 lg:order-1' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span
                          className={`font-label text-label-sm uppercase tracking-wider px-gutter-md py-gutter-xs rounded-full whitespace-nowrap ${tone.badge}`}
                        >
                          {category.code}
                        </span>
                        <span className="font-label text-label-sm uppercase tracking-wider text-cta-teal whitespace-nowrap">
                          100% Veg
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal">
                        {category.label}
                      </h3>
                      <p className={`font-body text-body-md ${tone.muted}`}>
                        {category.description}
                      </p>
                    </div>

                    <div
                      className={`border-t-2 ${tone.divider} pt-gutter-md flex flex-col gap-gutter-sm`}
                    >
                      {category.items.map((item, idx) => {
                        const qty = draftQuantities[item.id] ?? 0;
                        return (
                          <div
                            key={item.id}
                            className={`flex items-center justify-between gap-gutter-sm py-gutter-xs ${
                              idx < category.items.length - 1
                                ? `border-b ${tone.divider}`
                                : ''
                            }`}
                          >
                            <div className="min-w-0">
                              <span className="font-title text-[16px] leading-5 font-bold text-charcoal block truncate">
                                {item.name}
                              </span>
                              <span
                                className={`font-label text-[11px] uppercase tracking-wider tabular-nums ${tone.price}`}
                              >
                                {item.priceLabel}
                              </span>
                            </div>
                            <ItemDraftControl
                              itemName={item.name}
                              quantity={qty}
                              onUpdate={(delta) =>
                                onUpdateQuantity(item.id, delta)
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={category.id}
                className={`${tone.article} border-2 border-charcoal rounded-lg overflow-hidden shadow-[5px_5px_0_#151515] flex flex-col`}
              >
                <div className="overflow-hidden border-b-2 border-charcoal">
                  <SafeImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackLabel={category.label}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
                <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`font-label text-label-sm uppercase tracking-wider ${tone.kicker}`}
                      >
                        {category.code}
                      </span>
                      <span className="font-label text-label-sm uppercase tracking-wider text-cta-teal whitespace-nowrap">
                        100% Veg
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-charcoal">
                      {category.label}
                    </h3>
                    <p className={`font-body text-body-md ${tone.muted}`}>
                      {category.description}
                    </p>
                  </div>
                  <div
                    className={`border-t ${tone.divider} pt-gutter-sm flex flex-col gap-gutter-sm`}
                  >
                    {category.items.map((item, idx) => {
                      const qty = draftQuantities[item.id] ?? 0;
                      return (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between gap-gutter-sm py-1 ${
                            idx < category.items.length - 1
                              ? `border-b ${tone.divider}`
                              : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="font-title text-[15px] leading-5 font-bold text-charcoal block truncate">
                              {item.name}
                            </span>
                            <span
                              className={`font-label text-[11px] uppercase tracking-wider tabular-nums ${tone.price}`}
                            >
                              {item.priceLabel}
                            </span>
                          </div>
                          <ItemDraftControl
                            itemName={item.name}
                            quantity={qty}
                            onUpdate={(delta) =>
                              onUpdateQuantity(item.id, delta)
                            }
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface ItemDraftControlProps {
  itemName: string;
  quantity: number;
  onUpdate: (delta: number) => void;
}

function ItemDraftControl({
  itemName,
  quantity,
  onUpdate,
}: ItemDraftControlProps) {
  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => onUpdate(1)}
        aria-label={`Add ${itemName} to WhatsApp order draft`}
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface text-charcoal border-2 border-charcoal hover:bg-brand-teal hover:text-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
      >
        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-label text-[12px] uppercase tracking-wider">
          Add
        </span>
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={() => onUpdate(-1)}
        aria-label={`Remove one ${itemName}`}
        className="w-7 h-7 rounded-full bg-surface text-charcoal border-2 border-charcoal inline-flex items-center justify-center hover:bg-cream transition-colors"
      >
        <Minus className="w-3 h-3" aria-hidden="true" />
      </button>
      <span className="w-5 text-center font-label text-label-sm tabular-nums text-charcoal">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onUpdate(1)}
        aria-label={`Add one more ${itemName}`}
        className="w-7 h-7 rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal inline-flex items-center justify-center hover:bg-brand-teal transition-colors"
      >
        <Plus className="w-3 h-3" aria-hidden="true" />
      </button>
    </div>
  );
}
