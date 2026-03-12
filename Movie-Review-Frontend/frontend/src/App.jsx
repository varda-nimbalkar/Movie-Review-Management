import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import MovieListPage from './pages/movies/MovieListPage';
import MovieDetailPage from './pages/movies/MovieDetailPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProfilePage from './pages/profile/ProfilePage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-dark-500 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* Profile Page Routes */}
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
              } 
/>
              {/* Protected Routes (require authentication) */}
              <Route
                path="/movies"
                element={
                  <ProtectedRoute>
                    <MovieListPage />
                  </ProtectedRoute>
                }
              />

              {/* Movie Detail Route */}
              <Route
                path="/movies/:id"
                element={
                  <ProtectedRoute>
                    <MovieDetailPage />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/genres"
                element={
                  <ProtectedRoute>
                    <div className="pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                      <h1 className="text-3xl font-bold text-white">Genres</h1>
                      <p className="mt-4 text-gray-400">
                        Browse movies by genre - Coming soon! 🎭
                      </p>
                    </div>
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes (require admin privileges) */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDashboard />} />
              </Route>

              {/* Catch all - redirect to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
