import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <p>Verifying session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/log" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/log" replace />;
  }

  return children; 
};

export default ProtectedRoute;
