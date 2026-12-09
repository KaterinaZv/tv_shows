import { ADMIN_KEY_HEADER } from '@tv-shows/shared/analytics';
import corsMiddleware from 'cors';

import { AUTHORIZATION_HEADER } from '../shared/constants';
import { env } from '../shared/env';

export const cors = corsMiddleware({
  origin: env.clientOrigins,
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type', AUTHORIZATION_HEADER, ADMIN_KEY_HEADER],
});
