import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("hospitalToken");

  return token ? children : <Navigate to="/staff-login" replace />;
}
