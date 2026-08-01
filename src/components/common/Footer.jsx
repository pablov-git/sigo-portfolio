import Logo from "../../assets/logo/Logo=No, Size=M.svg";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-neutral-800 py-12 border-t border-neutral-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-start gap-12">

        {/* LOGO + DESCRIPCIÓN */}
        <div className="flex flex-col gap-4 w-full md:w-1/3">
          <img
            src={Logo}
            alt="logo"
            className="w-16 h-16 object-contain"
          />
          <p className="text-neutral-600 text-body max-w-xs">
            Plataforma para impulsar retos sociales y conectar a personas con organizaciones.
          </p>
        </div>

        {/* BLOQUES ESTABLES */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 w-full md:w-2/3">

          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Navegación</h3>
            <ul className="space-y-2 text-neutral-700">
              <li>Explorar retos</li>
              <li>Mapa</li>
              <li>Ranking</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Cuenta</h3>
            <ul className="space-y-2 text-neutral-700">
              <li>Mi perfil</li>
              <li>Mis retos</li>
              <li>Insignias</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Información</h3>
            <ul className="space-y-2 text-neutral-700">
              <li>Términos</li>
              <li>Privacidad</li>
              <li>Contacto</li>
            </ul>
          </div>

        </div>
      </div>

      <div className="text-center text-neutral-500 text-small mt-12">
        © {new Date().getFullYear()} SI GO
      </div>
    </footer>
  );
}
