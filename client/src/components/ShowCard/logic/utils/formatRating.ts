// 8.234 → "★ 8.2"; no rating → null, and the badge is not shown
export const formatRating = (rating: number | null) => (rating ? `★ ${rating.toFixed(1)}` : null);
