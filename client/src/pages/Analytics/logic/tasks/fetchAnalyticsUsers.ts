import type { AnalyticsUsersResponse } from '@tv-shows/shared/analytics';

import { httpClient } from '@/api/httpClient';
import { buildAdminHeaders } from '@/shared/utils/buildAdminHeaders';

// Users with collected analytics and the anonymous group
export const fetchAnalyticsUsers = (adminKey: string, signal?: AbortSignal) =>
  httpClient.get<AnalyticsUsersResponse>('/api/analytics/users', { headers: buildAdminHeaders(adminKey), signal });
