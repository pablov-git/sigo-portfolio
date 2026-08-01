import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const dashboardByRole = {
  PLATFORM_ADMIN: "/dashboard/admin",
  ONG_ADMIN: "/dashboard/organizacion",
  SPONSOR: "/dashboard/empresa",
  USER: "/dashboard/usuario",
};

function Dashboard() {
  const { currentUser } = useAuthStore();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={dashboardByRole[currentUser.role] || "/"} replace />;
}

export default Dashboard;
