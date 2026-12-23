import { BadgeCheck, MapPin } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { SITE_CONFIG } from '../config/siteConfig';
import { WAFFCHA_IMAGES } from '../data/waffchaData';

export function StorySection() {
  return (
    <section
      id="story"
      className="bg-brand-peach text-charcoal py-section px-gutter-md md:px-gutter-xl border-b-2 border-charcoal"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-surface p-1 border-2 border-charcoal shadow-[3px_3px_0_#151515] flex items-center justify-center shrink-0">
              <SafeImage
                src={WAFFCHA_IMAGES.logo}
                alt="Official Waffcha logo"
                fallbackLabel="Waffcha"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-sm uppercase tracking-widest text-charcoal">
                Official Brand Identity
              </span>
              <span className="font-editorial italic text-editorial-italic text-charcoal">
                Original storefront mark featuring “1995”
              </span>
            </div>
          </div>

          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal uppercase tracking-tight">
            THE SWEET SIDE OF LIFE.
          </h2>

          <p className="font-body text-body-lg text-charcoal/95 max-w-prose text-pretty">
            Right on Boring Road in Patna, Waffcha brings together the
            unmistakable cheer of our bright golden-yellow storefront, our
            scalloped logo emblem bearing the original “1995” detail, and a 100%
            vegetarian kitchen dedicated to freshly made desserts.
          </p>
          <p className="font-body text-body-md text-charcoal/85 max-w-prose text-pretty">
            Every visit is built around simple, joyful moments—warm Belgian
            waffles, fluffy pancakes, lollies, sundaes, and thick shakes shared
            with friends and family.
          </p>

          <div className="bg-brand-yellow text-charcoal border-2 border-charcoal rounded-md p-gutter-lg shadow-[4px_4px_0_#151515] flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <BadgeCheck className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span className="font-headline text-headline-md">
                100% Vegetarian Kitchen
              </span>
            </div>
            <span className="font-label text-label-sm uppercase tracking-wider px-gutter-md py-gutter-xs rounded-full bg-cta-teal text-on-cta-teal border border-charcoal whitespace-nowrap">
              {SITE_CONFIG.location.cityLine.replace(', Bihar', '')}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-lg overflow-hidden border-2 border-charcoal bg-brand-yellow shadow-[6px_6px_0_#151515] flex flex-col">
            <div className="p-gutter-xl md:p-12 flex flex-col items-center justify-center text-center gap-gutter-lg bg-brand-yellow">
              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden bg-surface p-2 border-2 border-charcoal shadow-[6px_6px_0_#151515] flex items-center justify-center">
                <SafeImage
                  src={WAFFCHA_IMAGES.logo}
                  alt="Waffcha official scalloped logo emblem"
                  fallbackLabel="Waffcha"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal font-label text-label-sm uppercase tracking-wider whitespace-nowrap">
                  <span className="w-2.5 h-2.5 rounded-full bg-surface" aria-hidden="true" />
                  {SITE_CONFIG.vegLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface text-charcoal border-2 border-charcoal font-label text-label-sm uppercase tracking-wider whitespace-nowrap">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  Patna, Bihar
                </span>
              </div>
            </div>
            <div className="px-gutter-lg py-gutter-md bg-surface border-t-2 border-charcoal flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
                Official Brand Seal
              </span>
              <span className="font-editorial italic text-body-md text-charcoal/75">
                {SITE_CONFIG.location.cityLine}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
