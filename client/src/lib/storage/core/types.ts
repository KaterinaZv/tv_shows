// The part of the Web Storage API the module needs; localStorage and sessionStorage both fit
export type StorageBackend = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export type StorageOptions = {
  // A getter, not a value: even reading window.localStorage throws when storage is blocked
  getBackend?: () => StorageBackend;
};
