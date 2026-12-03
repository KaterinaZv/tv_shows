import type { ShowCardDesign } from './types';

export const SHOW_CARD_DESIGN_FLAG = 'showCardDesign';

export const SHOW_CARD_DESIGNS: readonly ShowCardDesign[] = ['classic', 'poster'];

// Used while flags are loading and for any unknown value, so cards always render
export const DEFAULT_SHOW_CARD_DESIGN: ShowCardDesign = 'classic';
