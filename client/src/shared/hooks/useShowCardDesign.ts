import { getShowCardDesign } from '@/lib/featureFlags';

import { useFeatureFlags } from './useFeatureFlags';

// Design of show cards from the showCardDesign flag; classic while flags are loading
export const useShowCardDesign = () => getShowCardDesign(useFeatureFlags());
