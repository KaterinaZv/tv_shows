// Public API of the analytics module (ARCHITECTURE.md, rule 16)
export { appendToQueue } from './core/appendToQueue';
export { createEvent } from './core/createEvent';
export { getPersistentId } from './core/getPersistentId';
export { startAutoFlush } from './core/startAutoFlush';
export { subscribeToConnection } from './core/subscribeToConnection';
export type { EventEnvelope, FlushReason, IdStorage, PersistentId } from './core/types';
