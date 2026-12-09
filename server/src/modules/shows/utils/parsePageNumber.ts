// Page from the query: 1 when absent, null when it is not a positive integer
export const parsePageNumber = (page: unknown) => {
  const pageNumber = page === undefined ? 1 : Number(page);

  return Number.isInteger(pageNumber) && pageNumber >= 1 ? pageNumber : null;
};
