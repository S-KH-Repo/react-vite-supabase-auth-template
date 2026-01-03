// client/src/components/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/providers/useAuth";

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div>Loading...</div>;
  if (!user)
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  return <Outlet />;
};

export default ProtectedRoute;
