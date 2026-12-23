import {
  ArrowDown,
  Coffee,
  Cookie,
  IceCreamCone,
  MapPin,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { SITE_CONFIG } from '../config/siteConfig';
import { WAFFCHA_IMAGES } from '../data/waffchaData';

export function HeroSection() {
  return (
    <>
      <section
        id="home"
        className="bg-brand-yellow text-charcoal border-b-2 border-charcoal overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal shadow-[3px_3px_0_#151515]"
                >
                  <span
                    className="w-3 h-3 rounded-full bg-surface border border-charcoal/30"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-lg uppercase tracking-wider whitespace-nowrap">
                    {SITE_CONFIG.vegLabel}
                  </span>
                </span>
                <span className="font-editorial italic text-editorial-italic text-charcoal">
                  {SITE_CONFIG.location.cityLine.replace(', Bihar', '')}
                </span>
              </div>

              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-charcoal uppercase tracking-tight text-balance">
                WAFFLES THAT MAKE YOU GO WOW!
              </h1>

              <p className="font-body text-body-lg text-charcoal/90 max-w-prose text-pretty">
                {SITE_CONFIG.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal shadow-[4px_4px_0_#151515] hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg uppercase tracking-wider">
                    Explore Menu
                  </span>
                  <ArrowDown className="w-5 h-5" aria-hidden="true" />
                </a>

                <a
                  href="#visit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-surface text-charcoal border-2 border-charcoal shadow-[4px_4px_0_#151515] hover:bg-cream transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                  <span className="font-label text-label-lg uppercase tracking-wider">
                    Find Our Café
                  </span>
                </a>
              </div>

              <div className="pt-gutter-md border-t-2 border-charcoal/25 w-full flex flex-wrap items-center gap-gutter-lg">
                <div className="flex items-center gap-gutter-sm">
                  <Cookie
                    className="w-5 h-5 text-charcoal shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm uppercase tracking-wider text-charcoal whitespace-nowrap">
                    Belgian Waffles &amp; Pancakes
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <IceCreamCone
                    className="w-5 h-5 text-charcoal shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm uppercase tracking-wider text-charcoal whitespace-nowrap">
                    Lollies &amp; Sundaes
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <Coffee
                    className="w-5 h-5 text-charcoal shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm uppercase tracking-wider text-charcoal whitespace-nowrap">
                    Thick Shakes
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-xl overflow-hidden border-2 border-charcoal bg-cream shadow-[8px_8px_0_#151515]">
                <SafeImage
                  src={WAFFCHA_IMAGES.heroWaffle}
                  alt="Freshly baked golden Belgian waffle drizzled with melted chocolate and topped with strawberries"
                  fallbackLabel="Fresh Belgian Waffle"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="bg-surface border-t-2 border-charcoal px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
                  <span className="font-editorial italic text-editorial-italic text-charcoal">
                    Crisp outside. Cloud-soft inside.
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider px-gutter-md py-gutter-xs rounded-full bg-brand-yellow-soft text-charcoal border border-charcoal whitespace-nowrap">
                    Fresh Off The Iron
                  </span>
                </div>
              </div>

              <div className="absolute -top-5 -right-2 sm:-top-6 sm:-right-4 md:-right-6 w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-surface p-1 sm:p-1.5 border-2 border-charcoal shadow-[4px_4px_0_#151515] rotate-3 flex items-center justify-center">
                <SafeImage
                  src={WAFFCHA_IMAGES.logo}
                  alt="Official Waffcha logo"
                  fallbackLabel="Waffcha"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-cta-teal text-on-cta-teal border-b-2 border-charcoal py-gutter-sm px-gutter-md overflow-hidden">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-gutter-md text-center">
          <span className="font-label text-label-sm uppercase tracking-widest">
            ★ 100% VEGETARIAN DESSERT CAFÉ
          </span>
          <span className="font-label text-label-sm uppercase tracking-widest hidden sm:inline">
            ★ BELGIAN WAFFLES · PANCAKES · LOLLIES · SUNDAES · SHAKES
          </span>
          <span className="font-label text-label-sm uppercase tracking-widest">
            ★ BORING ROAD, PATNA
          </span>
        </div>
      </div>
    </>
  );
}
