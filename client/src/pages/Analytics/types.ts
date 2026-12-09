// Whose history is open: a user, all anonymous actions (anonymousId null) or one anonymous browser
export type AnalyticsSubject = { type: 'user'; email: string } | { type: 'anonymous'; anonymousId: string | null };
