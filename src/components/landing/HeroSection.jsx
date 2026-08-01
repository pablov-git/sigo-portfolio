import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="w-full max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 mb-28">
      <div className="flex flex-col items-start text-left">
        <h1 className="text-h1 text-neutral-900 font-heading mb-6">Convierte acciones locales en impacto medible</h1>
        <p className="text-body text-neutral-600 font-body mb-10 max-w-md">
          Descubre retos, colabora con organizaciones y consulta el progreso de cada iniciativa desde una única plataforma.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate("/login")}
            className="bg-primary-700 text-white rounded-lg cursor-pointer px-7 py-3 text-button font-body transition-opacity hover:opacity-85"
          >
            Acceder a la demo
          </button>
          <button
            onClick={() => navigate("/retos")}
            className="border border-neutral-300 text-neutral-700 rounded-lg cursor-pointer px-6 py-3 text-button font-body transition-colors hover:bg-primary-50"
          >
            Explorar retos
          </button>
        </div>
      </div>

      <div className="w-full h-72 rounded-xl overflow-hidden">
        <img
          src="/images/BannerHome.jpg"
          alt="Personas colaborando en una iniciativa comunitaria"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
