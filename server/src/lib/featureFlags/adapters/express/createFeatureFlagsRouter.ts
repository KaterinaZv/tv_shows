import { Router } from 'express';

import type { FeatureFlags } from '../../core/createFeatureFlags';
import { FeatureFlagError } from '../../core/FeatureFlagError';
import type { Flags } from '../../core/types';
import type { FeatureFlagsRouterOptions } from './types';

const DEFAULT_HEARTBEAT_MS = 25_000;

const toServerSentEvent = (flags: Flags) => `data: ${JSON.stringify(flags)}\n\n`;

// Express adapter: GET / (all flags), GET /set?name=&value=&key= (change from a browser), GET /stream (SSE)
export const createFeatureFlagsRouter = (
  featureFlags: FeatureFlags,
  { adminKey, heartbeatMs = DEFAULT_HEARTBEAT_MS }: FeatureFlagsRouterOptions,
) => {
  const router = Router();

  router.get('/', (_request, response) => {
    response.json(featureFlags.getAll());
  });

  router.get('/set', (request, response) => {
    const { name, value, key } = request.query;

    if (adminKey && key !== adminKey) {
      response.status(403).json({ message: 'A valid key is required to change feature flags' });

      return;
    }

    if (typeof name !== 'string' || typeof value !== 'string') {
      response.status(400).json({ message: 'Query parameters name and value are required' });

      return;
    }

    try {
      response.json(featureFlags.set(name, value));
    } catch (error) {
      if (!(error instanceof FeatureFlagError)) throw error;

      response.status(error.code === 'unknown-flag' ? 404 : 400).json({ message: error.message });
    }
  });

  router.get('/stream', (request, response) => {
    response.set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      // Disables response buffering in nginx-like proxies, so events arrive immediately
      'X-Accel-Buffering': 'no',
    });
    response.flushHeaders();

    // The current snapshot right away: a reconnecting client catches up with changes it missed
    response.write(toServerSentEvent(featureFlags.getAll()));

    const unsubscribe = featureFlags.subscribe((flags) => response.write(toServerSentEvent(flags)));
    // A comment line keeps the connection alive without triggering client events
    const heartbeat = setInterval(() => response.write(': ping\n\n'), heartbeatMs);

    request.on('close', () => {
      clearInterval(heartbeat);
      unsubscribe();
    });
  });

  return router;
};
