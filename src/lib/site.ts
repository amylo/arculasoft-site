// Company-level constants. Product-specific values live in `products` below.
export const company = {
  name: 'ArculaSoft',
  tagline: 'Thoughtful software for everyday problems.',
  description:
    'ArculaSoft builds small, focused apps for everyday problems: the tasks that are tedious, fiddly, or more annoying than they should be.',
  about:
    'ArculaSoft builds small, focused apps for everyday problems: the tasks that are tedious, fiddly, or more annoying than they should be. Behind every app is more than 16 years of software development experience, and care for the small details that make software pleasant to use.',
  /** Google Form embed URL (in the form editor: Send → <> → copy the src,
   *  ending in `viewform?embedded=true`). Shown on /contact/ in an iframe so
   *  no email address is published on the site. While null, /contact/ says
   *  the form is coming soon. */
  contactFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSf5zujQPNdJcfEpPXijUYtGGkXkFihBCKLefFqhBYnF4yfYcQ/viewform?embedded=true' as
      | string
      | null,
};

export interface Product {
  name: string;
  /** Home of the product's pages, with leading and trailing slash. */
  path: string;
  category: string;
  tagline: string;
  /** One plain sentence for the app's card on the home page. */
  summary: string;
  description: string;
  platforms: string;
  /** Play Store listing URL once published. While null, the site shows
   *  "Coming soon to Google Play" instead of a link. */
  playStoreUrl: string | null;
  /** Link-preview image for the product's pages, served from public/. */
  ogImage: string;
}

export const arcula: Product = {
  name: 'Arcula',
  path: '/arcula/',
  category: 'Personal finance',
  tagline: 'Keep your finances private.',
  summary: 'A personal finance tracker for Android.',
  description:
    'Arcula is an offline-first personal finance app. Your data stays on your device: no account, no server, no bank linking, no trackers.',
  platforms: 'Android now · iOS later',
  playStoreUrl: null,
  ogImage: '/arcula-icon.png',
};

// Listed in the Apps section on the home page, in this order.
export const products: Product[] = [arcula];
