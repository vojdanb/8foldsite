import { ROI, PRICE_PER_CALLER, DIALS_PER_CALLER } from '../data/pricing';

export type RoiInput = { callers: number; closeRate: number; acv: number };
export type RoiResult = {
  dials: number; booked: number; held: number; deals: number;
  revenue: number; cost: number; roi: number; costPerHeld: number;
};

/** booked = dials / 300, held = booked x 0.7, deals = held x close rate, revenue = deals x ACV. */
export function calcRoi({ callers, closeRate, acv }: RoiInput): RoiResult {
  const dials = callers * DIALS_PER_CALLER;
  const booked = dials / ROI.dialsPerMeeting;
  const held = booked * (1 - ROI.noShowRate);
  const deals = held * (closeRate / 100);
  const revenue = deals * acv;
  const cost = callers * PRICE_PER_CALLER;
  const roi = (revenue - cost) / cost;
  const costPerHeld = held > 0 ? cost / held : 0;
  return { dials, booked, held, deals, revenue, cost, roi, costPerHeld };
}
