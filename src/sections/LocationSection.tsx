import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface LocationSectionProps {
  onOpenOrderDrawer: () => void;
}

export function LocationSection({ onOpenOrderDrawer }: LocationSectionProps) {
  return (
    <section
      id="visit"
      className="bg-surface text-charcoal py-section px-gutter-md md:px-gutter-xl border-b-2 border-charcoal"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <div className="lg:col-span-5 bg-peach-soft text-charcoal border-2 border-charcoal rounded-lg p-gutter-xl shadow-[6px_6px_0_#151515] flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-wider px-gutter-md py-gutter-xs rounded-full bg-cta-teal text-on-cta-teal border border-charcoal self-start whitespace-nowrap">
              Visit Us
            </span>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-charcoal uppercase">
              {SITE_CONFIG.location.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Drop by our bright yellow storefront for fresh Belgian waffles,
              pancakes, sundaes, and shakes.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md border-t-2 border-charcoal/15 pt-gutter-lg">
            <div className="flex items-start gap-gutter-md">
              <MapPin
                className="w-[22px] h-[22px] text-cta-teal mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="font-label text-label-sm uppercase tracking-wider text-charcoal/70 block">
                  Address
                </span>
                <span className="font-title text-title-md text-charcoal">
                  {SITE_CONFIG.location.addressLine}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Phone
                className="w-[22px] h-[22px] text-cta-teal mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="font-label text-label-sm uppercase tracking-wider text-charcoal/70 block">
                  Contact Number
                </span>
                {SITE_CONFIG.contact.phoneHref ? (
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-title text-title-md text-charcoal hover:text-cta-teal hover:underline tabular-nums"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="font-title text-title-md text-charcoal tabular-nums">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Clock
                className="w-[22px] h-[22px] text-cta-teal mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="font-label text-label-sm uppercase tracking-wider text-charcoal/70 block">
                  Opening Hours
                </span>
                <span className="font-title text-title-md text-charcoal">
                  {SITE_CONFIG.contact.hoursDisplay}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-gutter-sm">
            <a
              href={SITE_CONFIG.location.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal shadow-[4px_4px_0_#151515] hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider">
                Get Directions
              </span>
            </a>
            <button
              type="button"
              onClick={onOpenOrderDrawer}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-surface text-charcoal border-2 border-charcoal shadow-[4px_4px_0_#151515] hover:bg-brand-yellow transition-colors duration-state-change whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider">
                WhatsApp
              </span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 bg-cream border-2 border-charcoal rounded-lg overflow-hidden shadow-[6px_6px_0_#151515] flex flex-col min-h-[380px]">
          <div className="bg-brand-yellow border-b-2 border-charcoal px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-charcoal">
              Google Maps · {SITE_CONFIG.location.cityLine}
            </span>
            <a
              href={SITE_CONFIG.location.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-wider text-charcoal hover:underline whitespace-nowrap shrink-0"
            >
              Open Map
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex-1 min-h-[320px] bg-cream-soft">
            <iframe
              title="Waffcha location map — Boring Road, Patna, Bihar"
              src={SITE_CONFIG.location.googleMapsEmbedUrl}
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
