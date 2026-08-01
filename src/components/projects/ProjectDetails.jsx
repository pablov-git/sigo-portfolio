import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProjectStore } from "../../store/projectStore";
import { useChallengeStore } from "../../store/challengeStore";
import useAuthStore from "../../store/authStore";

import { ChallengeTableRow } from "../common/challenges/ChallengeTableRow";

import { CATEGORY_ICONS } from "../../config/categoryIcons";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { currentProject, fetchProjectById } = useProjectStore();
  const { challenges, fetchByProject } = useChallengeStore();
  const currentUser = useAuthStore((state) => state.currentUser);
  const canManage = ["ONG_ADMIN", "PLATFORM_ADMIN"].includes(currentUser?.role);

  // =======================
  // STATUS LOGIC
  // =======================
  const getProjectStatus = (project) => {
    if (!project) return "";

    const now = new Date();
    const end = new Date(project.endDate);

    if (now > end) return "Finalizado";
    if (!project.isVerified) return "Borrador";
    if (project.isVerified && project.isActive) return "Activo";
    if (project.isVerified && !project.isActive) return "Cancelado";

    return "";
  };

  const getProjectStatusColor = (status) => {
    switch (status) {
      case "Activo":
        return "bg-green-100 text-green-800";
      case "Borrador":
        return "bg-yellow-100 text-yellow-800";
      case "Cancelado":
        return "bg-red-100 text-red-800";
      case "Finalizado":
        return "bg-gray-200 text-gray-700";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Evidencias mock
  const evidence = [
    { id: 1, name: "Reto X", user: "María Rodríguez", date: "01/12/2015", status: "Validado" },
    { id: 2, name: "Reto X", user: "Rosa López", date: "01/12/2015", status: "Rechazado" },
    { id: 3, name: "Reto X", user: "Lorena Ruiz", date: "01/12/2015", status: "Pendiente" }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Activo":
      case "Validado":
        return "bg-green-100 text-green-800";
      case "Finalizado":
      case "Pendiente":
        return "bg-gray-100 text-gray-800";
      case "Cancelado":
      case "Rechazado":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // =======================
  // FETCH PROJECT + CHALLENGES
  // =======================
  useEffect(() => {
    if (id) {
      fetchProjectById(Number(id));
      fetchByProject(Number(id));
    }
  }, [id, fetchProjectById, fetchByProject]);

  if (!currentProject) {
    return <p className="p-6 text-gray-700">Cargando proyecto...</p>;
  }

  const projectStatus = getProjectStatus(currentProject);

  return (
    <div className="flex-1 p-6 lg:p-8">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <a href="#" className="hover:text-gray-900">Inicio</a>
        <span>{">"}</span>
        <a href="#" className="hover:text-gray-900">Proyectos</a>
        <span>{">"}</span>
        <span className="text-gray-900 font-medium">{currentProject.projectName}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {currentProject.projectName}
          </h1>

          <div className="flex items-center gap-4">
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getProjectStatusColor(
                projectStatus
              )}`}
            >
              {projectStatus}
            </span>

            <span className="text-sm text-gray-600">
              Última actualización: {currentProject.createdAt}
            </span>
          </div>
        </div>

        {canManage && (
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/proyectos/${currentProject.id}/crear-reto`)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-sm"
            >
              Crear reto
            </button>
          </div>
        )}
      </div>

      {/* Project Info */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Descripción del proyecto</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">

            <p className="text-gray-700 text-sm mb-6">{currentProject.description}</p>

            {/* Categories with icons */}
            <div className="mb-6">
              <p className="font-semibold text-gray-900 mb-3">Categorías</p>

              <div className="flex gap-3 flex-wrap">
                {currentProject.categories?.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.name]; // SOCIAL, ENVIRONMENTAL, etc.

                  return (
                    <span
                      key={cat.id}
                      className="inline-flex items-center gap-2 bg-green-50 border border-green-300 text-green-700 px-3 py-1 rounded-full text-sm"
                    >
                      {Icon && <img src={Icon} alt={cat.displayName} className="w-4 h-4" />}
                      {cat.displayName}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-600 font-medium">Fecha inicio</p>
                <p className="text-gray-900 font-bold">{currentProject.startDate}</p>
              </div>

              <div>
                <p className="text-gray-600 font-medium">Fecha fin</p>
                <p className="text-gray-900 font-bold">{currentProject.endDate}</p>
              </div>

              <div>
                <p className="text-gray-600 font-medium">Localización</p>
                <p className="text-gray-900 font-bold">{currentProject.city}</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg flex items-center justify-center p-4 h-fit">
            <img
              src={currentProject.projectImageUrl}
              alt={currentProject.projectName}
              className="w-full h-48 object-cover rounded-lg mb-2"
            />
          </div>
        </div>
      </div>

      {/* Retos */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Retos</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Reto</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Fecha de creación</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Estado</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Participantes</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {challenges?.length > 0 ? (
                challenges.map((challenge) => (
                  <ChallengeTableRow
                    key={challenge.id}
                    challenge={challenge}
                    onView={() => navigate(`/retos/${challenge.id}`)}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-gray-600 italic">
                    No hay retos asociados a este proyecto.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Evidencias */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Evidencias recientes</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Reto</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Usuario</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Fecha de validación</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Estado</th>
              </tr>
            </thead>

            <tbody>
              {evidence.map((item) => (
                <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900 font-medium">{item.name}</td>
                  <td className="py-3 px-4 text-gray-600">{item.user}</td>
                  <td className="py-3 px-4 text-gray-600">{item.date}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
