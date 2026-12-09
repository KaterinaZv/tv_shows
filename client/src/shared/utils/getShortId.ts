// A random browser id is unreadable: the first characters are enough to tell guests apart
export const getShortId = (id: string) => id.slice(0, 6);
