import { useNavigate } from "react-router-dom";
import AwardIcon from "../../assets/icons/award.svg";
import FlagIcon from "../../assets/icons/flag.svg";
import StarIcon from "../../assets/icons/star.svg";
import FeatureCard from "./FeatureCard";
import HeroSection from "./HeroSection";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main id="home" role="main" className="relative pt-32 flex flex-col items-center bg-white font-body">
      <HeroSection />

      <section className="w-full max-w-6xl px-6 mb-20 mt-10 text-center">
        <h2 className="text-h1 text-neutral-900 mb-4 font-heading">Cómo funciona SI-GO</h2>
        <p className="text-neutral-600 mb-14 mx-auto max-w-3xl text-body">
          SI-GO conecta a personas, organizaciones y empresas mediante proyectos y retos de impacto social.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <FeatureCard
            icon={<img src={FlagIcon} className="w-7 h-7 opacity-80" alt="" />}
            title="Explora oportunidades"
            text="Consulta iniciativas por categoría, ubicación y fecha."
          />
          <FeatureCard
            icon={<img src={StarIcon} className="w-7 h-7 opacity-80" alt="" />}
            title="Participa en retos"
            text="Únete a actividades concretas y registra las evidencias solicitadas."
          />
          <FeatureCard
            icon={<img src={AwardIcon} className="w-7 h-7 opacity-80" alt="" />}
            title="Mide tu impacto"
            text="Acumula puntos, niveles e insignias tras validar cada participación."
          />
        </div>
      </section>

      <section className="w-full max-w-4xl px-6 mb-28 text-center">
        <h2 className="text-h1 text-neutral-900 mb-6 font-heading">Explora todos los perfiles de la plataforma</h2>
        <p className="text-neutral-600 mb-10 mx-auto max-w-3xl text-body">
          Esta versión de portfolio utiliza datos simulados y permite acceder como usuario, ONG, empresa o administrador.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="rounded-lg cursor-pointer transition-colors hover:opacity-85 bg-primary-700 text-white px-7 py-3 text-button font-body"
        >
          Acceder a la demo
        </button>
      </section>
    </main>
  );
}
