// Token from the "Authorization: Bearer <token>" header, otherwise null
export const parseBearerToken = (header: string | undefined) => {
  const [scheme, token] = header?.split(' ') ?? [];

  return scheme === 'Bearer' && token ? token : null;
};
