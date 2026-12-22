import type { RouteObject } from 'react-router';
import { Navigate } from 'react-router';

import { BookingLayout } from '@/flows/booking/BookingLayout/BookingLayout';
import { CinemaStep } from '@/flows/booking/CinemaStep/CinemaStep';
import { SeatStep } from '@/flows/booking/SeatStep/SeatStep';
import { SessionStep } from '@/flows/booking/SessionStep/SessionStep';
import { SummaryStep } from '@/flows/booking/SummaryStep/SummaryStep';
import { Analytics } from '@/pages/Analytics/Analytics';
import { Login } from '@/pages/Login/Login';
import { ShowsExplorer } from '@/pages/ShowsExplorer/ShowsExplorer';
import { Tickets } from '@/pages/Tickets/Tickets';

import { ROUTES } from './paths';

export const APP_ROUTES: RouteObject[] = [
  { path: ROUTES.home, element: <ShowsExplorer /> },
  { path: ROUTES.login, element: <Login /> },
  { path: ROUTES.analytics, element: <Analytics /> },
  { path: ROUTES.tickets, element: <Tickets /> },
  {
    path: ROUTES.booking,
    element: <BookingLayout />,
    children: [
      { index: true, element: <CinemaStep /> },
      { path: 'cinema', element: <CinemaStep /> },
      { path: 'session', element: <SessionStep /> },
      { path: 'seat', element: <SeatStep /> },
      { path: 'summary', element: <SummaryStep /> },
    ],
  },
  { path: '*', element: <Navigate to={ROUTES.home} replace /> },
];
