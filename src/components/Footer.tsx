import { Camera, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { MENU_CATEGORIES, type MenuFilterId } from '../data/menuData';
import { NAV_LINKS, WAFFCHA_IMAGES } from '../data/waffchaData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onSelectCategory: (category: MenuFilterId) => void;
  onOpenOrderDrawer: () => void;
}

export function Footer({ onSelectCategory, onOpenOrderDrawer }: FooterProps) {
  return (
    <footer className="bg-brand-yellow text-charcoal py-section px-gutter-md md:px-gutter-xl">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col items-start gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-surface p-1 border-2 border-charcoal shadow-[4px_4px_0_#151515] flex items-center justify-center shrink-0">
                <SafeImage
                  src={WAFFCHA_IMAGES.logo}
                  alt="Official Waffcha logo"
                  fallbackLabel="Waffcha"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-cta-teal text-on-cta-teal border-2 border-charcoal shadow-[2px_2px_0_#151515] whitespace-nowrap">
                <span
                  className="w-2.5 h-2.5 rounded-full bg-surface"
                  aria-hidden="true"
                />
                <span className="font-label text-label-sm uppercase tracking-wider">
                  {SITE_CONFIG.vegLabel}
                </span>
              </span>
            </div>
            <p className="font-display text-headline-md text-charcoal uppercase tracking-tight">
              {SITE_CONFIG.closingLine}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-charcoal">
              Explore
            </span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="font-body text-body-md text-charcoal hover:underline w-fit"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Menu Categories Column */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-charcoal">
              Menu
            </span>
            {MENU_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href="#menu"
                onClick={() => onSelectCategory(category.id)}
                className="font-body text-body-md text-charcoal hover:underline w-fit"
              >
                {category.label}
              </a>
            ))}
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-charcoal">
              Visit &amp; Connect
            </span>
            <p className="font-body text-body-md text-charcoal">
              {SITE_CONFIG.location.cityLine}
            </p>
            <p className="font-body text-body-md text-charcoal tabular-nums">
              {SITE_CONFIG.contact.phoneHref ? (
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:underline"
                >
                  Phone: {SITE_CONFIG.contact.phoneDisplay}
                </a>
              ) : (
                <>Phone: {SITE_CONFIG.contact.phoneDisplay}</>
              )}
            </p>
            <p className="font-body text-body-md text-charcoal">
              {SITE_CONFIG.contact.hoursDisplay}
            </p>
            <div className="flex flex-col gap-2 pt-gutter-xs">
              <button
                type="button"
                onClick={onOpenOrderDrawer}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-charcoal hover:underline w-fit"
              >
                <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </button>
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-charcoal hover:underline w-fit"
              >
                <Camera className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Instagram ({SITE_CONFIG.social.instagramHandle})</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-charcoal/25 pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-charcoal">
            © {SITE_CONFIG.brandName} · {SITE_CONFIG.location.cityLine}
          </span>
          <span className="font-editorial italic text-body-md text-charcoal">
            {SITE_CONFIG.vegDescription}
          </span>
        </div>
      </div>
    </footer>
  );
}
