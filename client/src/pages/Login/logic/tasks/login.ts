import type { LoginRequest, LoginResponse, User } from '@tv-shows/shared/auth';

import { saveAuthToken } from '@/api/authToken';
import { httpClient } from '@/api/httpClient';
import { flushEvents } from '@/tasks/flushEvents';

// Logs in by email: the backend opens a session, the client keeps its token for the next requests
export const login = async (email: string): Promise<User> => {
  const body: LoginRequest = { email };
  const { user, token } = await httpClient.post<LoginResponse>('/api/auth/login', { body });

  // Actions before logging in are sent as anonymous: the server links them to the user by the browser id
  void flushEvents();
  saveAuthToken(token);

  return user;
};
