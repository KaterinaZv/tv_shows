import { isBuyTicketEnabled } from '@/lib/featureFlags';
import { useFeatureFlags } from '@/shared/hooks/useFeatureFlags';

// Feature flag buyTicket: opens the entrances to ticket sales for everyone, live
export const useIsBuyTicketEnabled = () => isBuyTicketEnabled(useFeatureFlags());
