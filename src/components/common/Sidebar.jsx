import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const menuItemsAdmin = [
  { label: "Inicio", path: "/dashboard/admin" },
  { label: "Proyectos y retos", path: "/projects" },
  { label: "Participaciones", path: "/participations" },
  { label: "Validaciones", path: "/validations" },
  { label: "Perfil", path: "/perfil" },
];

const menuItemsOngAdmin = [
  { label: "Inicio", path: "/dashboard/organizacion" },
  { label: "Mis proyectos", path: "/projects" },
  { label: "Retos públicos", path: "/retos" },
  { label: "Validaciones", path: "/validations" },
  { label: "Perfil", path: "/perfil" },
];

export default function Sidebar() {
  const { currentUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const menuItems =
    currentUser?.role === "PLATFORM_ADMIN"
      ? menuItemsAdmin
      : currentUser?.role === "ONG_ADMIN"
        ? menuItemsOngAdmin
        : [];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="w-64 min-h-full bg-white border-r flex flex-col" role="navigation" aria-label="Menú lateral">
      <div className="px-4 pt-4 text-xs font-medium uppercase tracking-wide text-gray-500">
        Modo demostración
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <span className="text-sm font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
