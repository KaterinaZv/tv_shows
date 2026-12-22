import type { FlagDefinitions } from '@/lib/featureFlags';

// All feature flags of the app: a new flag is one more entry here
export const FEATURE_FLAG_DEFINITIONS: FlagDefinitions = {
  showCardDesign: {
    type: 'variant',
    values: ['classic', 'poster'],
    defaultValue: 'classic',
    description: 'Design of show cards in search results and favorites',
  },
  buyTicket: {
    type: 'boolean',
    defaultValue: false,
    description: 'Buy Ticket button on show cards and the link to bought tickets in the header',
  },
};
