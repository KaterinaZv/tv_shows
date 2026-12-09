export type Props = {
  genres: string[];
  selectedGenres: string[];
  onGenreToggle: (genre: string) => void;
  onReset: () => void;
};

export type GenreChip = {
  value: string;
  label: string;
  isActive: boolean;
};
