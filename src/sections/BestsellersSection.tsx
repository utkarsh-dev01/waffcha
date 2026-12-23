import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import type { MenuFilterId } from '../data/menuData';
import { WAFFCHA_IMAGES } from '../data/waffchaData';

interface BestsellersSectionProps {
  onSelectCategory: (category: MenuFilterId) => void;
}

export function BestsellersSection({
  onSelectCategory,
}: BestsellersSectionProps) {
  return (
    <section
      id="bestsellers"
      className="bg-surface text-charcoal py-section px-gutter-md md:px-gutter-xl border-b-2 border-charcoal"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div>
            <span className="font-editorial italic text-editorial-italic text-cta-teal">
              Most loved on Boring Road
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase tracking-tight">
              THE WAFFCHA CRAVINGS
            </h2>
          </div>
          <span className="font-label text-label-sm uppercase tracking-wider px-gutter-md py-gutter-xs rounded-full bg-brand-peach text-charcoal border-2 border-charcoal self-start md:self-auto whitespace-nowrap">
            Editorial Bestsellers
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-cream-soft border-2 border-charcoal rounded-lg overflow-hidden shadow-[6px_6px_0_#151515]">
            <div className="overflow-hidden border-b-2 border-charcoal">
              <SafeImage
                src={WAFFCHA_IMAGES.bestseller1}
                alt="Double-layered crispy Belgian waffle sandwich filled with chocolate hazelnut cream"
                fallbackLabel="Featured Waffle Sandwich"
                className="w-full aspect-[4/3] object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.03]"
              />
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-wider text-cta-teal">
                  House Favourite 01
                </span>
                <span className="font-label text-label-sm text-charcoal/70 tabular-nums whitespace-nowrap">
                  Price TBD
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-charcoal">
                Featured Waffle Sandwich
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Description and pricing to be populated from the official
                Waffcha café menu.
              </p>
              <a
                href="#menu"
                onClick={() => onSelectCategory('sandwiches')}
                className="mt-1 inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wider text-cta-teal hover:underline w-fit"
              >
                Explore Waffle Sandwiches
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-xl">
            <div className="bg-brand-yellow border-2 border-charcoal rounded-lg p-gutter-xl shadow-[6px_6px_0_#151515] flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
                Café Note
              </span>
              <p className="font-editorial italic text-headline-lg-mobile md:text-headline-lg text-charcoal text-pretty">
                “Warm, crisp, golden, and 100% vegetarian—made to turn an
                ordinary evening into a celebration.”
              </p>
            </div>

            <div className="flex-1 bg-peach-soft border-2 border-charcoal rounded-lg overflow-hidden shadow-[6px_6px_0_#151515] grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 overflow-hidden border-b-2 md:border-b-0 md:border-r-2 border-charcoal">
                <SafeImage
                  src={WAFFCHA_IMAGES.bestseller2}
                  alt="Warm waffle sundae layered with vanilla ice cream scoops and hot chocolate fudge"
                  fallbackLabel="Featured Sundae"
                  className="w-full h-full min-h-[240px] object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.03]"
                />
              </div>
              <div className="md:col-span-5 p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-cta-teal">
                    House Favourite 02
                  </span>
                  <h3 className="font-headline text-headline-md text-charcoal">
                    Featured Waffle Sundae
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted text-balance">
                    Official bestseller name and price slot ready for launch.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-charcoal/20">
                  <span className="font-label text-label-sm text-charcoal/75 tabular-nums whitespace-nowrap">
                    Price TBD
                  </span>
                  <a
                    href="#menu"
                    onClick={() => onSelectCategory('sundaes')}
                    className="font-label text-label-sm uppercase tracking-wider text-cta-teal underline whitespace-nowrap"
                  >
                    See Sundaes
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
