import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isLoggedIn =
    sessionStorage.getItem("undeStaffLoggedIn") === "true";

  return isLoggedIn ? children : <Navigate to="/staff-login" replace />;
}