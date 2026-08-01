import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useState, useRef } from "react";
import LoginForm from "./LoginForm";
import Logo from "../../assets/logo/Logo=No, Size=M.svg";
import AvatarUser from "../../assets/icons/avatar-user.svg";

export default function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuthStore();
  const [showLogin, setShowLogin] = useState(false);

  const loginButtonRef = useRef(null);

  const isLogged = !!currentUser;
  const role = currentUser?.role;

  const publicLinks = [
    { to: "/", label: "Inicio" },
    { to: "/retos", label: "Retos" },
    { to: "/mapa", label: "Explorar mapa" },
  ];

  const filteredLinks =
    isLogged && role === "USER"
      ? publicLinks.filter((l) => l.to !== "/mapa")
      : publicLinks;

  const dashboardLinks = {
    PLATFORM_ADMIN: [{ to: "/dashboard/admin", label: "Panel Admin" }],
    SPONSOR: [{ to: "/dashboard/empresa", label: "Panel Empresa" }],
    ONG_ADMIN: [{ to: "/dashboard/organizacion", label: "Panel Organización" }],
    USER: [],
  };

  const dashboardLink = isLogged ? dashboardLinks[role] : null;

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className="fixed w-full top-0 left-0 z-50 py-3 shadow-sm bg-white font-body"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-70"
            onClick={() => navigate("/")}
          >
            <img src={Logo} alt="Logo" className="w-11 h-11" />
          </div>

          <div className="flex items-center gap-10">

            {/* Links */}
            <ul className="hidden md:flex space-x-8 text-body text-neutral-800">

              {filteredLinks.map(({ to, label, state }) => (
                <li key={label}>
                  <Link
                    to={to}
                    state={state}
                    className="transition-colors hover:text-primary-700"
                  >
                    {label}
                  </Link>
                </li>
              ))}

              {/* Mis retos (usuario) */}
              {isLogged && role === "USER" && (
                <li>
                  <Link
                    to="/mis-retos"
                    className="transition-colors hover:text-primary-700"
                  >
                    Mis retos
                  </Link>
                </li>
              )}

              {/* Panel */}
              {dashboardLink && dashboardLink.length > 0 && (
                <li>
                  <Link
                    to={dashboardLink[0].to}
                    className="transition-colors hover:text-primary-700"
                  >
                    {dashboardLink[0].label}
                  </Link>
                </li>
              )}
            </ul>

            {/* Botones de login / perfil */}
            <div className="flex items-center gap-4">
              {!isLogged && (
                <>
                  <button
                    ref={loginButtonRef}
                    onClick={() => setShowLogin(true)}
                    aria-haspopup="dialog"
                    aria-expanded={showLogin ? "true" : "false"}
                    aria-controls="loginDialog"
                    className="rounded-xl cursor-pointer px-5 py-2 text-button border border-primary-700 text-primary-700 transition-colors hover:bg-primary-50"
                  >
                    Iniciar sesión
                  </button>

                </>
              )}

              {isLogged && (
                <>
                  <button
                    onClick={() => navigate("/perfil")}
                    className="w-10 h-10 rounded-full overflow-hidden border border-neutral-300 cursor-pointer transition-opacity hover:opacity-70"
                    aria-label="Abrir perfil de usuario"
                  >
                    <img
                      src={currentUser.userImgUrl || AvatarUser}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      navigate("/");
                    }}
                    className="
                      font-body text-body 
                      text-secondary-700 cursor-pointer 
                      transition-opacity hover:opacity-70
                    "
                  >
                    Cerrar sesión
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {showLogin && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-[999]"
          onClick={() => setShowLogin(false)}
        >
          <LoginForm
            onClose={() => setShowLogin(false)}
            triggerButtonRef={loginButtonRef}
          />
        </div>
      )}
    </>
  );
}
