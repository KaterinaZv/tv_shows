import type { Flags } from '../../core/types';
import { DEFAULT_SHOW_CARD_DESIGN, SHOW_CARD_DESIGN_FLAG, SHOW_CARD_DESIGNS } from './constants';
import type { ShowCardDesign } from './types';

const isShowCardDesign = (value: unknown): value is ShowCardDesign =>
  SHOW_CARD_DESIGNS.some((design) => design === value);

// Adapter for show cards: raw flag value → a design the cards know how to render
export const getShowCardDesign = (flags: Flags | undefined): ShowCardDesign => {
  const value = flags?.[SHOW_CARD_DESIGN_FLAG];

  return isShowCardDesign(value) ? value : DEFAULT_SHOW_CARD_DESIGN;
};
