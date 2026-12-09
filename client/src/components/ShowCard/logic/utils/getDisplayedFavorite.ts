// Optimistic star: while the request is in flight it already shows the new state
export const getDisplayedFavorite = (isFavorite: boolean, isPending: boolean) => (isPending ? !isFavorite : isFavorite);
