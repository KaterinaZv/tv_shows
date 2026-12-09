// "Comedy, Drama," → ["Comedy", "Drama"]
export const parseGenreList = (genres: unknown) =>
  typeof genres === 'string' && genres.length > 0
    ? genres
        .split(',')
        .map((genre) => genre.trim())
        .filter(Boolean)
    : [];
