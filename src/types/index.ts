export type CandleShape = 'Pillar' | 'Tapered' | 'Tart';
export type CandleFlavor = 'Chocolate' | 'Vanilla' | 'Strawberry' | 'Mocha' | 'Matcha';
export type CandleWick = 'Pretzel Stick' | 'Licorice Strand' | 'Almond Stick';
export type CandleTopping = 'Sprinkles' | 'Cocoa Drizzle' | 'Gold Flakes';

export interface CandleDesign {
  id?: string;
  shape: CandleShape;
  flavor: CandleFlavor;
  color: string;
  wick: CandleWick;
  toppings: CandleTopping[];
  description: string;
  pairing: string;
  createdAt?: any;
}
