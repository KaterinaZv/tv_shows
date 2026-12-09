// Positive integer from a route or query parameter, otherwise null
export const parsePositiveInt = (value: unknown) => {
  const number = typeof value === 'string' && value.length > 0 ? Number(value) : NaN;

  return Number.isInteger(number) && number > 0 ? number : null;
};
