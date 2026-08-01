import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import useAuthStore from '../../store/authStore';
import { useProjectStore } from '../../store/projectStore';
import { useChallengeStore } from '../../store/challengeStore';

import { StatCard } from '../common/StatCard';
import { SectionHeader } from '../common/SectionHeader';
import { EmptyState } from '../common/EmptyState';
import { ProjectTableRow } from '../projects/ProjectTableRow';
import { ProgressBar } from '../common/ProgressBar';
import FlagIcon from '../../assets/icons/flag.svg';
import StarIcon from '../../assets/icons/star.svg';
import TimerIcon from '../../assets/icons/material-symbols_timer-outline-rounded.svg';
import PeopleIcon from '../../assets/icons/charm_people.svg';

export default function OrganizationDashboard() {
  const navigate = useNavigate();

  const currentUser = useAuthStore((state) => state.currentUser);
  const isLoading = useAuthStore((state) => state.isLoading);

  const { projects, fetchProjects, deleteProject, loading: projectsLoading } = useProjectStore();
  const { challenges, fetchChallenges, loading: challengesLoading } = useChallengeStore();

  const isAdmin = currentUser?.role === 'ONG_ADMIN';

  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const isVerified =
    currentUser?.verified ||
    currentUser?.ong?.isVerified ||
    currentUser?.organization?.isVerified;

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    if (currentUser) {
      fetchProjects();
      fetchChallenges();
    }
  }, [currentUser, fetchProjects, fetchChallenges]);

  const resolveProjectStatus = (p) => {
    if (!p.isVerified) return "Borrador";
    if (p.isActive === false) return "Cancelado";
    if (p.endDate && new Date(p.endDate) < new Date()) return "Finalizado";
    return "Activo";
  };

  const calculateProgress = (challenge) => {
    if (!challenge) return 0;
    if (challenge.completedTasks && challenge.totalTasks) {
      return Math.round((challenge.completedTasks / challenge.totalTasks) * 100);
    }
    return 0;
  };

  const activeProjects = projects?.filter((p) => resolveProjectStatus(p) === "Activo").length || 0;
  const completedChallenges = challenges?.filter((c) => c.status === "Finalizado").length || 0;
  const activeChallenges = challenges?.filter((c) => c.status === "Activo") || [];
  const pendingValidations = challenges?.filter((c) => c.status === "Activo").reduce((sum, c) => sum + (c.pendingValidations || 0), 0) || 0;
  const totalParticipants = projects?.reduce((sum, p) => sum + (p.participantsCount || 0), 0) || 0;

  const challengeProgress = activeChallenges.slice(0, 3).map((challenge) => ({
    id: challenge.id,
    label: challenge.name || challenge.title || "Reto sin nombre",
    date: challenge.createdAt || challenge.startDate || "00/00/0000",
    percentage: calculateProgress(challenge),
  }));

  // ===========================
  // PAGINACIÓN
  // ===========================
  const totalPages = Math.ceil(projects.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProjects = projects.slice(indexOfFirst, indexOfLast);

  const handleDeleteProject = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este proyecto?")) {
      await deleteProject(id);
    }
  };

  // ===========================
  // LOADING STATES
  // ===========================
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-600 text-lg">Por favor, inicia sesión</p>
      </div>
    );
  }

  // ===========================
  // RENDER
  // ===========================
  return (
    <>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            ¡Bienvenido, {currentUser.firstName}!
          </h1>
          <p className="text-gray-600 mt-1">Resumen de actividad</p>
        </div>

        {isAdmin && (
          <div className="flex gap-3">
            <button
              onClick={() => {
                if (!isVerified) {
                  setShowVerificationModal(true);
                  return;
                }
                navigate("/crear-proyecto");
              }}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              + Crear nuevo proyecto
            </button>
          </div>
        )}
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<img src={FlagIcon} alt="Flag" className="w-8 h-8 filter-primary" />}
          label="Proyectos activos"
          value={activeProjects}
        />

        <StatCard
          icon={<img src={StarIcon} alt="Flag" className="w-8 h-8 filter-primary" />}
          label="Retos completados"
          value={completedChallenges}
        />
        <StatCard
          icon={<img src={TimerIcon} alt="Flag" className="w-8 h-8 filter-primary" />}
          label="Validaciones pendientes"
          value={pendingValidations}
        />
        <StatCard
          icon={<img src={PeopleIcon} alt="Flag" className="w-8 h-8 filter-primary" />}
          label="Usuarios participando"
          value={totalParticipants}
        />
      </div>

      {/* PROJECTS SUMMARY */}
      <div className="mb-8">
        <SectionHeader
          title={isAdmin ? "Resumen proyectos" : "Mis proyectos"}
          linkText="Ver todo"
          onLinkClick={() => navigate('/projects')}
        />

        {projectsLoading ? (
          <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
            <div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Cargando proyectos...</p>
          </div>
        ) : projects?.length > 0 ? (
          <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Proyecto</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Estado</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Fecha de creación</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Retos</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Participantes</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {currentProjects.map((project) => (
                  <ProjectTableRow
                    key={project.id}
                    project={project}
                    onView={(p) => navigate(`/proyecto/${p.id}`)}
                    onDelete={handleDeleteProject}
                  />
                ))}
              </tbody>
            </table>

            {/* PAGINACIÓN ESTILO */}
            <div className="flex justify-center gap-2 mt-4 p-5">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-1 rounded-lg border-2 border-gray-300 bg-white text-gray-700 disabled:opacity-50 hover:bg-gray-100 transition"
              >
                Anterior
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-1 rounded-lg border-2 transition ${
                    currentPage === page
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-1 rounded-lg border-2 border-gray-300 bg-white text-gray-700 disabled:opacity-50 hover:bg-gray-100 transition"
              >
                Siguiente
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200">
            <EmptyState icon={<img src={FlagIcon}/>} message="No hay proyectos para mostrar" />
          </div>
        )}
      </div>

      {/* CHALLENGES PROGRESS */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <SectionHeader
          title="Progreso de retos"
          linkText="Ver todo"
          onLinkClick={() => navigate('/projects?tab=retos')}
        />

        {challengesLoading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Cargando retos...</p>
          </div>
        ) : challengeProgress.length > 0 ? (
          <>
            {challengeProgress.map((challenge) => (
              <ProgressBar
                key={challenge.id}
                label={challenge.label}
                date={challenge.date}
                percentage={challenge.percentage}
                icon={<img src={FlagIcon}/>}
              />
            ))}
          </>
        ) : (
          <EmptyState icon={<img src={StarIcon}/>} message="No hay retos en progreso" />
        )}
      </div>

      {/* MODAL */}
      {showVerificationModal && (
        <div className="fixed inset-0 flex items-center justify-center z-999 pointer-events-none">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg pointer-events-auto border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Verificación requerida
            </h2>

            <p className="text-gray-600 mb-6">
              Para crear un proyecto, tu organización debe estar verificada.
              Por favor completa el proceso de verificación desde tu perfil.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowVerificationModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cerrar
              </button>

              <button
                onClick={() => {
                  setShowVerificationModal(false);
                  navigate("/perfil");
                }}
                className="px-4 py-2 rounded-lg bg-green-700 text-white hover:bg-green-800"
              >
                Ir a verificar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
