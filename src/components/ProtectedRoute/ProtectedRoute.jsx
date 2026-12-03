import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, permittedRoles }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return <div>Cargando...</div>;
  }
  if (!user || (permittedRoles && !permittedRoles.includes(user.rol))) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
};

export default ProtectedRoute;
