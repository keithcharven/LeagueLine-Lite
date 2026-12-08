import { BrowserRouter, Route, Routes } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { BookmarkProvider } from './context/BookmarkContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LeaguesPage from './pages/LeaguesPage';
import LeagueDetailPage from './pages/LeagueDetailPage';
import LeagueFormPage from './pages/LeagueFormPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import RegisterPage from './pages/RegisterPage';


export default function App() {
  return (
    <AuthProvider>
      <BookmarkProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<LeaguesPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage/>} />
              <Route path="leagues/:id" element={<LeagueDetailPage />} />

              <Route
                path="leagues/new"
                element={
                  <ProtectedRoute requiredRole="ORGANIZER">
                    <LeagueFormPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="leagues/:id/edit"
                element={
                  <ProtectedRoute requiredRole="ORGANIZER">
                    <LeagueFormPage />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </BookmarkProvider>
    </AuthProvider>
  );
}