import { useEffect } from "react";
import { useProjectStore } from "../../store/projectStore";
import { ProjectCard } from "./ProjectCard";
import { useAuthStore } from "../../store/authStore";
import { useNavigate } from "react-router-dom";

export default function ProjectList() {
  const { projects, fetchProjects } = useProjectStore();
  const { currentUser } = useAuthStore();
  const navigate = useNavigate();

  // Roles que pueden crear proyectos
  const canCreate =
    currentUser?.role === "PLATFORM_ADMIN" || currentUser?.role === "ONG_ADMIN";

  // Traer proyectos al montar
  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Filtrar proyectos según rol
  const visibleProjects = projects.filter((project) => {
    if (!currentUser) return false;

    if (currentUser.role === "PLATFORM_ADMIN") {
      return true; // admin ve todos
    }

    if (currentUser.role === "ONG_ADMIN") {
      // solo los proyectos de su organización
      return project.organizationId === currentUser.organizationId;
    }

    // otros roles, opcionalmente puedes filtrar proyectos públicos o asignados
    return false;
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      
      {/* Botón para crear proyecto */}
      {canCreate && (
        <div className="mb-6 flex justify-end">
          <button
            onClick={() => navigate("/crear-proyecto")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow"
          >
            Crear Proyecto
          </button>
        </div>
      )}

      {/* Lista de proyectos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {visibleProjects.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No hay proyectos para mostrar.
          </p>
        )}
      </div>
    </div>
  );
}
