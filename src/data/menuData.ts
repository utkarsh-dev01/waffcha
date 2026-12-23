import { WAFFCHA_IMAGES } from './waffchaData';

export type MenuCategoryId =
  | 'waffles'
  | 'pancakes'
  | 'sandwiches'
  | 'lollies'
  | 'sundaes'
  | 'shakes';

export type MenuFilterId = 'all' | MenuCategoryId;

export interface MenuItem {
  id: string;
  name: string;
  note: string;
  /** Keep null/undefined until actual menu pricing is provided by the client */
  priceLabel: string;
  isVeg: true;
  categoryId: MenuCategoryId;
}

export interface MenuCategory {
  id: MenuCategoryId;
  code: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  cardTone: 'white' | 'peach' | 'teal' | 'yellow';
  featuredWide?: boolean;
  imagePosition?: 'left' | 'right';
  items: MenuItem[];
}

export const MENU_FILTERS: { id: MenuFilterId; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'waffles', label: 'Belgian Waffles' },
  { id: 'pancakes', label: 'Pancakes' },
  { id: 'sandwiches', label: 'Waffle Sandwiches' },
  { id: 'lollies', label: 'Lollies' },
  { id: 'sundaes', label: 'Sundaes' },
  { id: 'shakes', label: 'Shakes & Beverages' },
];

/**
 * Editable sample menu data.
 * No actual prices or availability are invented—update names and priceLabel
 * values once the official Waffcha menu sheet is finalized.
 */
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'waffles',
    code: 'Category 01',
    label: 'Belgian Waffles',
    description:
      'Golden, crisp-edged Belgian waffles served warm from the iron with rich toppings and sauces.',
    image: WAFFCHA_IMAGES.menuWaffles,
    imageAlt: 'Classic golden Belgian waffles served warm',
    cardTone: 'white',
    featuredWide: true,
    imagePosition: 'left',
    items: [
      {
        id: 'belgian-waffle-01',
        name: 'Signature Belgian Waffle Slot 01',
        note: 'Sample entry — update with official waffle name & toppings',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'waffles',
      },
      {
        id: 'belgian-waffle-02',
        name: 'Signature Belgian Waffle Slot 02',
        note: 'Sample entry — update with official waffle name & toppings',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'waffles',
      },
      {
        id: 'belgian-waffle-03',
        name: 'Signature Belgian Waffle Slot 03',
        note: 'Sample entry — update with official waffle name & toppings',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'waffles',
      },
    ],
  },
  {
    id: 'pancakes',
    code: 'Category 02',
    label: 'Pancakes',
    description:
      'Soft, pillowy stacks layered with warm syrups and sweet café finishes.',
    image: WAFFCHA_IMAGES.menuPancakes,
    imageAlt: 'Fluffy golden mini pancakes drizzled with syrup',
    cardTone: 'peach',
    items: [
      {
        id: 'pancake-01',
        name: 'Mini Pancake Slot 01',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'pancakes',
      },
      {
        id: 'pancake-02',
        name: 'Mini Pancake Slot 02',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'pancakes',
      },
    ],
  },
  {
    id: 'sandwiches',
    code: 'Category 03',
    label: 'Waffle Sandwiches',
    description:
      'Double-crisp waffle pockets generously filled with creamy layers.',
    image: WAFFCHA_IMAGES.menuWaffleSandwich,
    imageAlt: 'Double-layered crispy waffle sandwich',
    cardTone: 'white',
    items: [
      {
        id: 'sandwich-01',
        name: 'Waffle Sandwich Slot 01',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'sandwiches',
      },
      {
        id: 'sandwich-02',
        name: 'Waffle Sandwich Slot 02',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'sandwiches',
      },
    ],
  },
  {
    id: 'lollies',
    code: 'Category 04',
    label: 'Lollies',
    description:
      'Handheld waffle-on-a-stick treats dipped and decorated to delight.',
    image: WAFFCHA_IMAGES.menuLollies,
    imageAlt: 'Chocolate dipped waffle lollies on sticks',
    cardTone: 'white',
    items: [
      {
        id: 'lolly-01',
        name: 'Waffle Lolly Slot 01',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'lollies',
      },
      {
        id: 'lolly-02',
        name: 'Waffle Lolly Slot 02',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'lollies',
      },
    ],
  },
  {
    id: 'sundaes',
    code: 'Category 05',
    label: 'Sundaes',
    description:
      'Warm waffle bites paired with cool scoops, rich fudge, and crunch.',
    image: WAFFCHA_IMAGES.menuSundaes,
    imageAlt: 'Layered waffle sundae with ice cream',
    cardTone: 'teal',
    items: [
      {
        id: 'sundae-01',
        name: 'Waffle Sundae Slot 01',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'sundaes',
      },
      {
        id: 'sundae-02',
        name: 'Waffle Sundae Slot 02',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'sundaes',
      },
    ],
  },
  {
    id: 'shakes',
    code: 'Category 06',
    label: 'Shakes & Beverages',
    description:
      'Thick, indulgent shakes and refreshing café pours crafted to pair with every waffle.',
    image: WAFFCHA_IMAGES.menuShakes,
    imageAlt: 'Thick chocolate caramel milkshake with mini waffle garnish',
    cardTone: 'yellow',
    featuredWide: true,
    imagePosition: 'right',
    items: [
      {
        id: 'shake-01',
        name: 'Thick Shake Slot 01',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'shakes',
      },
      {
        id: 'shake-02',
        name: 'Beverage Slot 02',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'shakes',
      },
      {
        id: 'shake-03',
        name: 'Beverage Slot 03',
        note: 'Sample entry — edit in src/data/menuData.ts',
        priceLabel: 'Price TBD',
        isVeg: true,
        categoryId: 'shakes',
      },
    ],
  },
];

export const ALL_MENU_ITEMS: MenuItem[] = MENU_CATEGORIES.flatMap(
  (category) => category.items,
);
