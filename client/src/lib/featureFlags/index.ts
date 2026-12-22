// Public API of the feature flags module (ARCHITECTURE.md, rule 16)
export { isBuyTicketEnabled } from './adapters/buyTicket/isBuyTicketEnabled';
export { getShowCardDesign } from './adapters/showCardDesign/getShowCardDesign';
export type { ShowCardDesign } from './adapters/showCardDesign/types';
export { parseFlags } from './core/parseFlags';
export { subscribeToFlags } from './core/subscribeToFlags';
export type { Flags, FlagValue } from './core/types';
