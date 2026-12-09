// The page belongs to a query and a genre selection: a new key sends pagination back to page 1
export const getPageResetKey = (searchQuery: string, selectedGenres: string[]) =>
  JSON.stringify([searchQuery, selectedGenres]);
