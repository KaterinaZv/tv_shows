// "2017-10-01" → "2017"
export const getYear = (date: string | null) => date?.slice(0, 4) ?? null;
