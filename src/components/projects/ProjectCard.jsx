import { useState } from "react";
import { Link } from "react-router-dom";
import { StatusBadge } from "../common/badge/StatusBadge";
import TagGroup from "../common/tag/TagGroup";
import { CATEGORY_ICONS } from "../../config/categoryIcons";
import GeoPinIcon from "../../assets/icons/geo-pin.svg";
import DateIcon from "../../assets/icons/calendar.svg";

export const ProjectCard = ({
  project,
  onCreateChallenge,
  isVerified,
  openVerificationModal,
  icons = {}
}) => {
  // ================================
  //   ESTADO PARA EL POP-UP LOCAL
  // ================================
  const [showProjectStatusModal, setShowProjectStatusModal] = useState(false);
  const [blockedStatus, setBlockedStatus] = useState("");

  // Evaluar estado del proyecto
  const resolveProjectStatus = (p) => {
    if (!p?.isVerified) return "Borrador";
    if (p?.isActive === false) return "Cancelado";
    if (p?.endDate && new Date(p.endDate) < new Date()) return "Finalizado";
    return "Activo";
  };

  const status = resolveProjectStatus(project);

  // ================================
  //     HANDLER PRINCIPAL
  // ================================
  const handleCreateChallenge = () => {
    // 1) ONG no verificada → pop-up existente
    if (!isVerified) {
      openVerificationModal?.();
      return;
    }

    // 2) Proyecto no activo → nuevo pop-up
    if (status !== "Activo") {
      setBlockedStatus(status);
      setShowProjectStatusModal(true);
      return;
    }

    // 3) OK → navegamos
    onCreateChallenge?.(project);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">

      {/* ================================
               POP-UP DENTRO DEL COMPONENTE
         ================================ */}
      {showProjectStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setShowProjectStatusModal(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-lg shadow-xl p-6 max-w-md w-full z-10">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              El proyecto no está activo
            </h2>

            <p className="text-gray-700 mb-4">
              Tu proyecto está actualmente en estado{" "}
              <strong>{blockedStatus}</strong>.  
              Solo los proyectos <strong>activos</strong> pueden crear retos.
            </p>

            <button
              onClick={() => setShowProjectStatusModal(false)}
              className="w-full py-2 mt-2 bg-green-700 hover:bg-green-800 transition text-white rounded-lg"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* Imagen */}
      {project.projectImageUrl && (
        <img
          src={project.projectImageUrl}
          alt={project.title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-5">
        {/* Categorías + estado */}
        <div className="flex items-center justify-between mb-3">
          {project.categories?.length > 0 && (
            <TagGroup
              categories={project.categories.map((cat) => ({
                id: cat.id,
                name: cat.name,
                displayName: cat.displayName,
                icon: CATEGORY_ICONS[cat.name] || null
              }))}
              size="sm"
            />
          )}

          <StatusBadge status={status} />
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {project.projectName}
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {project.description || "Descripción no disponible"}
        </p>

        {/* Fechas / ubicación */}
        <div className="space-y-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <img src={DateIcon} className="filter-primary" />
            <span>Fecha inicio: {project.startDate || "00/00/0000"}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={DateIcon} className="filter-primary" />
            <span>Fecha fin: {project.endDate || "00/00/0000"}</span>
          </div>

          <div className="flex items-center gap-2">
            <img src={GeoPinIcon} className="filter-primary" />
            <span>{project.city || "Ubicación no especificada"}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            {icons.flag || <span>🚩</span>}
            <span>Retos activos: {project.challengesCount || 0}</span>
          </div>

          <div className="flex items-center gap-1">
            {icons.clock || <span>⏱️</span>}
            <span>Validaciones pendientes: {project.pendingValidations || 0}</span>
          </div>

          <div className="flex items-center gap-1">
            {icons.users || <span>👥</span>}
            <span>Participantes: {project.participantsCount || 0}</span>
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-2">
          <button
            onClick={handleCreateChallenge}
            disabled={!isVerified || status !== "Activo"}
            className={`flex-1 px-4 py-2 border rounded-lg font-medium transition-colors
              ${
                isVerified && status === "Activo"
                  ? "border-green-700 text-green-700 hover:bg-green-50 cursor-pointer"
                  : "border-gray-300 text-gray-400 bg-gray-100 cursor-not-allowed"
              }`}
          >
            Crear reto
          </button>

          <Link
            to={`/proyecto/${project.id}`}
            className="flex-1 px-4 py-2 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 transition-colors text-center"
          >
            Ver detalles
          </Link>
        </div>
      </div>
    </div>
  );
};
