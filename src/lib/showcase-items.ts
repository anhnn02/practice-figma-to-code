export interface ShowcaseItem {
  /** URL-friendly slug used as the route name and path. */
  slug: string;
  /** Title displayed on the home page card. */
  title: string;
  /** Short description shown under the title. */
  description: string;
  /** Lucide-ish / emoji glyph rendered as a visual hint on the card. */
  glyph?: string;
  /** Vue Router route name to navigate to. */
  routeName: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    slug: 'button',
    title: 'Button',
    description: 'Primary, secondary, tertiary and link variants with loading and destructive states.',
    glyph: '⬛',
    routeName: 'ButtonShowcase',
  },
];
