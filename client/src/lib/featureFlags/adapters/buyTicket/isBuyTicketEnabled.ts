import type { Flags } from '../../core/types';
import { BUY_TICKET_FLAG } from './constants';

// Adapter for ticket sales: off while flags are loading and for any unexpected value
export const isBuyTicketEnabled = (flags: Flags | undefined) => flags?.[BUY_TICKET_FLAG] === true;
