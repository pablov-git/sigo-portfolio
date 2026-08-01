import useAuthStore from "../../store/authStore";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Logo from "../../assets/logo/LogoConNombre.svg";

function Layout() {
  const { currentUser } = useAuthStore();
  const role = currentUser?.role;
  const useSidebar = role === "PLATFORM_ADMIN" || role === "ONG_ADMIN";

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {useSidebar && (
        <div className="w-full flex items-center justify-start px-6 py-4 border-b bg-white">
          <img src={Logo} alt="Logo" className="h-12 object-contain" />
        </div>
      )}

      {!useSidebar && <Navbar />}

      <div className="flex flex-1">
        {useSidebar && (
          <aside className="w-64 bg-white border-r flex flex-col">
            <Sidebar role={role} />
          </aside>
        )}

        <main className="flex-1 bg-gray-50 p-4">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default Layout;
