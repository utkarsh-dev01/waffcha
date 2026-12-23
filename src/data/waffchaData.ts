/**
 * All image paths point to permanent local files inside /public/logo and /public/images.
 * Safe for direct GitHub -> Vercel deployment with zero external or temporary URLs.
 */
export const WAFFCHA_IMAGES = {
  logo: '/logo/waffcha-logo.png',
  heroWaffle: '/images/hero-waffle.jpg',
  menuWaffles: '/images/hero-waffle.jpg',
  menuPancakes: '/images/menu-pancakes.jpg',
  menuWaffleSandwich: '/images/menu-waffle-sandwich.jpg',
  menuLollies: '/images/menu-lollies.jpg',
  menuSundaes: '/images/menu-sundaes.jpg',
  menuShakes: '/images/menu-shakes.jpg',
  bestseller1: '/images/menu-waffle-sandwich.jpg',
  bestseller2: '/images/menu-sundaes.jpg',
} as const;

export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Our Story', href: '#story', id: 'story' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Visit Us', href: '#visit', id: 'visit' },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  colSpanClass: string;
  imageClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'belgian-waffle-plate',
    src: WAFFCHA_IMAGES.heroWaffle,
    alt: 'Freshly baked golden Belgian waffle topped with melted dark chocolate and fresh strawberries',
    caption: 'Crisp Belgian waffle with melted chocolate & berries',
    colSpanClass: 'md:col-span-7',
    imageClass: 'w-full h-full min-h-[260px] object-cover',
  },
  {
    id: 'waffle-lollies',
    src: WAFFCHA_IMAGES.menuLollies,
    alt: 'Three golden Belgian waffle lollies dipped in dark, milk, and white chocolate with hazelnuts',
    caption: 'Handheld chocolate-dipped waffle lollies',
    colSpanClass: 'md:col-span-5',
    imageClass: 'w-full h-full min-h-[260px] object-cover',
  },
  {
    id: 'mini-pancakes',
    src: WAFFCHA_IMAGES.menuPancakes,
    alt: 'Fluffy golden mini pancakes stacked and drizzled with warm syrup and chocolate',
    caption: 'Fluffy golden mini pancakes drizzled warm',
    colSpanClass: 'md:col-span-4',
    imageClass: 'w-full aspect-[4/3] object-cover',
  },
  {
    id: 'waffle-sundae',
    src: WAFFCHA_IMAGES.menuSundaes,
    alt: 'Layered waffle sundae in a fluted glass with vanilla ice cream and hot fudge',
    caption: 'Layered waffle sundae with cool scoops',
    colSpanClass: 'md:col-span-4',
    imageClass: 'w-full aspect-[4/3] object-cover',
  },
  {
    id: 'thick-shake',
    src: WAFFCHA_IMAGES.menuShakes,
    alt: 'Thick chocolate caramel milkshake crowned with whipped cream and a crisp mini waffle wedge',
    caption: 'Thick chocolate caramel shake with waffle garnish',
    colSpanClass: 'md:col-span-4',
    imageClass: 'w-full aspect-[4/3] object-cover',
  },
];
