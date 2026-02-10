import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ role, children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  // Not logged in
  if (!user) return <Navigate to="/login" replace />;

  // Role check
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // ✅ If wrapped with children → render children
  if (children) return children;

  // ✅ If used as layout route → render nested routes
  return <Outlet />;
};

export default ProtectedRoute;
