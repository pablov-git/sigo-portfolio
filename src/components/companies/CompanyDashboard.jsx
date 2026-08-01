import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";
import { useProjectStore } from "../../store/projectStore";
import { StatCard } from "../common/StatCard";
import FlagIcon from "../../assets/icons/flag.svg";
import PeopleIcon from "../../assets/icons/charm_people.svg";
import StarIcon from "../../assets/icons/star.svg";

export default function CompanyDashboard() {
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.currentUser);
  const { projects, fetchProjects, loading } = useProjectStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const activeProjects = (projects || []).filter((project) => project.isActive);
  const participants = activeProjects.reduce(
    (total, project) => total + (project.participantsCount || 0),
    0,
  );
  const challenges = activeProjects.reduce(
    (total, project) => total + (project.challengesCount || 0),
    0,
  );

  return (
    <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <span className="text-sm font-medium text-primary-700">Panel de empresa · demo</span>
          <h1 className="mt-1 text-3xl font-bold text-gray-900">
            Bienvenido, {currentUser?.firstName || "empresa"}
          </h1>
          <p className="mt-2 text-gray-600">
            Consulta proyectos verificados en los que una empresa podría colaborar o aportar recursos.
          </p>
        </div>
        <button
          onClick={() => navigate("/retos")}
          className="rounded-lg bg-primary-700 px-5 py-2.5 font-medium text-white hover:bg-primary-600"
        >
          Explorar retos
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={<img src={FlagIcon} className="w-6 h-6" alt="" />}
          label="Proyectos disponibles"
          value={activeProjects.length}
        />
        <StatCard
          icon={<img src={StarIcon} className="w-6 h-6" alt="" />}
          label="Retos activos"
          value={challenges}
        />
        <StatCard
          icon={<img src={PeopleIcon} className="w-6 h-6" alt="" />}
          label="Participaciones"
          value={participants}
        />
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Proyectos destacados</h2>
            <p className="mt-1 text-sm text-gray-600">Datos ficticios para mostrar el flujo empresarial.</p>
          </div>
        </div>

        {loading ? (
          <p className="py-8 text-center text-gray-500">Cargando proyectos...</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeProjects.slice(0, 4).map((project) => (
              <article key={project.id} className="rounded-lg border border-gray-200 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{project.projectName}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-gray-600">{project.description}</p>
                  </div>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                    Activo
                  </span>
                </div>
                <div className="mt-4 flex gap-5 text-sm text-gray-600">
                  <span>{project.challengesCount || 0} retos</span>
                  <span>{project.participantsCount || 0} participantes</span>
                </div>
                <button
                  onClick={() => navigate(`/proyecto/${project.id}`)}
                  className="mt-4 text-sm font-medium text-primary-700 hover:underline"
                >
                  Ver proyecto
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
