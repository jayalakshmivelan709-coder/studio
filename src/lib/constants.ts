import type { CandleDesign, CandleFlavor, CandleShape, CandleTopping, CandleWick } from '@/types';

export const SHAPES: CandleShape[] = ['Pillar', 'Tapered', 'Tart'];
export const FLAVORS: CandleFlavor[] = ['Chocolate', 'Vanilla', 'Strawberry', 'Mocha', 'Matcha'];
export const WICKS: CandleWick[] = ['Pretzel Stick', 'Licorice Strand', 'Almond Stick'];
export const TOPPINGS: CandleTopping[] = ['Sprinkles', 'Cocoa Drizzle', 'Gold Flakes'];

export const COLOR_SWATCHES: string[] = ['#FFC0CB', '#FFD700', '#D2B48C', '#90EE90', '#ADD8E6', '#E6E6FA'];

export const DEFAULT_DESIGN: CandleDesign = {
  shape: 'Pillar',
  flavor: 'Vanilla',
  color: '#FFC0CB',
  wick: 'Pretzel Stick',
  toppings: [],
  description: '',
  pairing: '',
};
