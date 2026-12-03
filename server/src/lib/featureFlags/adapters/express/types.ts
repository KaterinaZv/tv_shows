export type FeatureFlagsRouterOptions = {
  // When set, changing a flag requires ?key=<adminKey>; reading and streaming stay open
  adminKey: string | null;
  // Keeps proxies from closing an idle stream
  heartbeatMs?: number;
};
