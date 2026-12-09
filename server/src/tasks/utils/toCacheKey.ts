// "/search/shows" + { q: "Dark" } → "/search/shows|q=dark": the same request in any letter case hits the same entry
export const toCacheKey = (path: string, params: Record<string, string>) =>
  [path, ...Object.entries(params).map(([key, value]) => `${key}=${value.toLowerCase()}`)].join('|');
