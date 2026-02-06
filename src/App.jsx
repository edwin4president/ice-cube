import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { KYCProvider } from './contexts/KYCContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import KYC from './pages/KYC';
import Home from './pages/Home';

function RequireAuth({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

// PRD v2: KYC is optional; user sees dashboard immediately after signup
function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={user ? <Navigate to="/home" replace /> : <Login />} />
      <Route path="/signup" element={user ? <Navigate to="/home" replace /> : <Signup />} />
      <Route
        path="/kyc"
        element={
          <RequireAuth>
            <KYC />
          </RequireAuth>
        }
      />
      <Route
        path="/home"
        element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <KYCProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </KYCProvider>
    </AuthProvider>
  );
}
