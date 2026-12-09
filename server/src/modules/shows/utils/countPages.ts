// At least one page, even for an empty list, so "page 1 of 1" stays valid
export const countPages = (itemsCount: number, pageSize: number) => Math.max(1, Math.ceil(itemsCount / pageSize));
