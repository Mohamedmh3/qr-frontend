import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from '@shared/components/ProtectedRoute/ProtectedRoute';
import { useAuthStore } from '@store/authStore';

// Pages
import LoginPage from '@features/auth/pages/LoginPage';
import SignupPage from '@features/auth/pages/SignupPage';
import HomePage from '@features/home/pages/HomePage';
import QRCodePage from '@features/qr/pages/QRCodePage';
import TeamsListPage from '@features/teams/pages/TeamsListPage';
import TeamDetailsPage from '@features/teams/pages/TeamDetailsPage';
import CreateTeamPage from '@features/teams/pages/CreateTeamPage';
import GamesListPage from '@features/games/pages/GamesListPage';
import NotFoundPage from '@pages/NotFoundPage';
// import AboutPage from '@features/about/pages/AboutPage';

// Styles
import '@styles/global.scss';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 30000,
    },
  },
});

const App: React.FC = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Auth Routes - Redirect to home if already logged in */}
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
          />
          <Route
            path="/signup"
            element={isAuthenticated ? <Navigate to="/" replace /> : <SignupPage />}
          />

          {/* Public Routes - Accessible to everyone */}
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/games" element={<GamesListPage />} />
          {/* <Route path="/about" element={<AboutPage />} /> */}

          {/* Protected Routes - Require authentication */}
          <Route
            path="/qr"
            element={
              <ProtectedRoute>
                <QRCodePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <QRCodePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <QRCodePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teams"
            element={
              <ProtectedRoute>
                <TeamsListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teams/create"
            element={
              <ProtectedRoute>
                <CreateTeamPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teams/:teamId"
            element={
              <ProtectedRoute>
                <TeamDetailsPage />
              </ProtectedRoute>
            }
          />

          {/* Catch all - show 404 page */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>

      {/* Toast Notifications - Minecraft Theme */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'linear-gradient(135deg, #654321 0%, #3D2817 100%)',
            color: '#fff',
            border: '4px solid #8B4500',
            fontFamily: "'Press Start 2P', cursive",
            fontSize: '0.75rem',
            padding: '1rem',
            boxShadow: '0 8px 20px rgba(0,0,0,0.5), 0 0 0 2px #2A1810',
            fontWeight: '400',
            textTransform: 'none',
            letterSpacing: '0',
          },
          success: {
            iconTheme: {
              primary: '#50c878',
              secondary: '#fff',
            },
            style: {
              border: '4px solid #50c878',
            },
          },
          error: {
            iconTheme: {
              primary: '#dc143c',
              secondary: '#fff',
            },
            style: {
              border: '4px solid #dc143c',
            },
          },
        }}
      />
    </QueryClientProvider>
  );
};

export default App;
