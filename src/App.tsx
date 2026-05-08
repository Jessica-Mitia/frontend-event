import React from 'react';
import { 
  createRouter, 
  createRoute, 
  createRootRoute, 
  RouterProvider, 
  Outlet 
} from '@tanstack/react-router';
import { HomePage } from './pages/HomePage';
import { EventPage } from './pages/EventPage';
import { SessionPage } from './pages/SessionPage';
import { SpeakerPage } from './pages/SpeakerPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { SpeakersPage } from './pages/SpeakersPage';
import { PublicLayout } from './components/public/Layout';
import { Toaster } from '@blinkdotnew/ui';

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <PublicLayout>
      <Outlet />
      <Toaster position="top-right" />
    </PublicLayout>
  ),
});

// Pages
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const eventRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/event',
  component: EventPage,
});

const sessionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/session/$sessionId',
  component: SessionPage,
});

const speakerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/speaker/$speakerId',
  component: SpeakerPage,
});

const speakersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/speakers',
  component: SpeakersPage,
});

const favoritesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/favorites',
  component: FavoritesPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  eventRoute,
  sessionRoute,
  speakerRoute,
  speakersRoute,
  favoritesRoute,
]);

const router = createRouter({ routeTree });

// Register for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
