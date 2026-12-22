// Screens of the flow in the order they follow each other
export const BOOKING_STEPS = ['cinema', 'session', 'seat', 'summary'] as const;

export const CINEMAS_QUERY_KEY = ['cinemas'] as const;

export const SHOW_QUERY_KEY = ['show'] as const;

// The choice lives in the URL: it survives a reload, and the browser's Back button works
export const CHOICE_PARAMS = { cinema: 'cinema', session: 'session', seat: 'seat' } as const;
