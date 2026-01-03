import { Navigate } from "react-router-dom";
import Header from "./Header";

function ProtectedRoute({ children }) {
  const role = localStorage.getItem("role");

  if (!role) {
    return <Navigate to="/" />;
  }

  return (
    <>
      <Header />
      {children}
    </>
  );
}

export default ProtectedRoute;
