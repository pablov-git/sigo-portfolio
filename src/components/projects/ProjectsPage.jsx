import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import useAuthStore from '../../store/authStore';
import { useProjectStore } from '../../store/projectStore';
import { useChallengeStore } from '../../store/challengeStore';

import { StatCard } from '../common/StatCard';
import { SectionHeader } from '../common/SectionHeader';
import { EmptyState } from '../common/EmptyState';
import { ProjectTableRow } from '../projects/ProjectTableRow';
import { ProjectCard } from '../projects/ProjectCard';
import { ProgressBar } from '../common/ProgressBar';
import { SearchBar } from '../common/SearchBar';
import { FilterDropdown } from '../common/FilterDropdown';
import { TabNavigation } from '../common/TabNavigation';

import FlagIcon from '../../assets/icons/flag.svg';
import StarIcon from '../../assets/icons/star.svg';
import TimerIcon from '../../assets/icons/material-symbols_timer-outline-rounded.svg';
import PeopleIcon from '../../assets/icons/charm_people.svg';
import { ChallengeTableRow } from '../common/challenges/ChallengeTableRow';

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const currentUser = useAuthStore((state) => state.currentUser);
  const { projects, fetchProjects, loading: projectsLoading } = useProjectStore();
  const { challenges, fetchChallenges, loading: challengesLoading } = useChallengeStore();

  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'proyectos');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  // -------------------------------
  // 🔥 ESTADO CLAVE: VERIFICACIÓN ONG
  // -------------------------------
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const isVerified =
    currentUser?.verified ||
    currentUser?.ong?.isVerified ||
    currentUser?.organization?.isVerified;

  // -------------------------------
  const isAdmin = ['ONG_ADMIN'].includes(currentUser?.role);

  useEffect(() => {
    if (currentUser) {
      fetchProjects();
      fetchChallenges();
    }
  }, [currentUser, fetchProjects, fetchChallenges]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  // 🔥 FIX: aceptar varios formatos de respuesta
  const projectsArray = Array.isArray(projects)
    ? projects
    : Array.isArray(projects?.data)
    ? projects.data
    : Array.isArray(projects?.content)
    ? projects.content
    : [];

  const challengesArray = Array.isArray(challenges)
    ? challenges
    : Array.isArray(challenges?.data)
    ? challenges.data
    : Array.isArray(challenges?.content)
    ? challenges.content
    : [];

  // 🔥 Normalizador de categorías
  const normalizeCategories = (project) => {
    if (!project) return [];

    if (Array.isArray(project.categories)) {
      return project.categories.map(c => (typeof c === "string" ? c : c?.name)).filter(Boolean);
    }

    if (typeof project.category === "string") return [project.category];
    if (project.category?.name) return [project.category.name];

    return [];
  };

  const filteredProjects = projectsArray.filter(project => {
    const title = project.title?.toLowerCase() || '';
    const search = searchQuery.toLowerCase();

    const matchesSearch = title.includes(search);
    const matchesStatus = !statusFilter || project.status === statusFilter;

    const projectCategories = normalizeCategories(project);
    const matchesCategory =
      !categoryFilter || projectCategories.includes(categoryFilter);

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const filteredChallenges = challengesArray.filter(challenge => {
    const search = searchQuery.toLowerCase();
    const matchesSearch =
      challenge.name?.toLowerCase().includes(search) ||
      challenge.title?.toLowerCase().includes(search);

    const matchesStatus = !statusFilter || challenge.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalProjects = projectsArray.length;
  const totalChallenges = challengesArray.length;
  const pendingValidations = challengesArray
    .filter(c => c.status === 'Activo')
    .reduce((sum, c) => sum + (c.pendingValidations || 0), 0);

  const totalParticipants = projectsArray.reduce(
    (sum, p) => sum + (p.participantsCount || 0),
    0
  );

  const tabs = [
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'retos', label: 'Retos' }
  ];

  const statusOptions = [
    { value: 'Activo', label: 'Activo' },
    { value: 'Cancelado', label: 'Cancelado' },
    { value: 'Finalizado', label: 'Finalizado' },
    { value: 'Borrador', label: 'Borrador' }
  ];

  const categoryOptions = [
    { value: 'Medioambiental', label: 'Medioambiental' },
    { value: 'Social', label: 'Social' },
    { value: 'Educación', label: 'Educación' }
  ];

  const loading = projectsLoading || challengesLoading;

  // -------------------------------
  // 🔥 MODAL DE VERIFICACIÓN (SIN FONDO NEGRO)
  // -------------------------------
  const VerificationModal = showVerificationModal && (
    <div className="fixed inset-0 flex items-center justify-center z-[9999]">
      <div className="bg-white shadow-xl border border-gray-200 rounded-xl p-6 max-w-sm w-full">
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Verificación requerida
        </h2>

        <p className="text-gray-600 mb-6">
          Tu organización debe estar verificada para realizar esta acción.
        </p>

        <button
          onClick={() => setShowVerificationModal(false)}
          className="w-full py-2 px-4 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
        >
          Entendido
        </button>
      </div>
    </div>
  );

  // ------------------------------------------------------
  // SI ESTÁ CARGANDO
  // ------------------------------------------------------
  if (loading && projectsArray.length === 0 && challengesArray.length === 0) {
    return (
      <>
        {VerificationModal}
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Cargando...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {VerificationModal}

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <button onClick={() => navigate('/')} className="hover:text-gray-900">
          Inicio
        </button>
        <span>›</span>
        <span className="text-gray-900 font-medium">Proyectos</span>
      </div>

      {/* Header con verificación */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Proyectos y retos</h1>

        {isAdmin && (
          <div className="flex gap-3">
            <button
              onClick={() => {
                if (!isVerified) {
                  setShowVerificationModal(true);
                  return;
                }
                if (projectsArray.length === 0) {
                  navigate("/crear-proyecto");
                  return;
                }
                navigate(`/proyecto/${projectsArray[0].id}/crear-reto`);
              }}
              className="bg-white hover:bg-gray-50 text-green-700 border border-green-700 px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <span>+ Nuevo reto</span>
            </button>

            <button
              onClick={() => {
                if (!isVerified) {
                  setShowVerificationModal(true);
                  return;
                }
                navigate("/crear-proyecto");
              }}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <span>+ Nuevo proyecto</span>
            </button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<img src={FlagIcon} alt="Flag" className="w-6 h-6" />}
          label="Total proyectos"
          value={totalProjects}
        />
        <StatCard
          icon={<img src={StarIcon} alt="Star" className="w-6 h-6" />}
          label="Total retos"
          value={totalChallenges}
        />
        <StatCard
          icon={<img src={TimerIcon} alt="Timer" className="w-6 h-6" />}
          label="Validaciones pendientes"
          value={pendingValidations}
        />
        <StatCard
          icon={<img src={PeopleIcon} alt="People" className="w-6 h-6" />}
          label="Usuarios participando"
          value={totalParticipants}
        />
      </div>

      {/* Tabs and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        {/* Filters */}
        <div className="flex gap-4 mt-6">
          <div className="flex-1">
            <SearchBar
              placeholder={activeTab === 'proyectos' ? "Buscar proyectos" : "Buscar retos"}
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>

          <FilterDropdown
            label="Estado"
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
          />

          {activeTab === 'proyectos' && (
            <FilterDropdown
              label="Categoría"
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={categoryOptions}
            />
          )}

          <FilterDropdown
            label="Fecha"
            value={dateFilter}
            onChange={setDateFilter}
            options={[
              { value: 'reciente', label: 'Más reciente' },
              { value: 'antigua', label: 'Más antigua' }
            ]}
          />
        </div>
      </div>

      {/* Content */}
      {activeTab === 'proyectos' ? (
        <>
          {projectsLoading && filteredProjects.length === 0 ? (
            <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
              <div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando proyectos...</p>
            </div>
          ) : filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project}

                  // 🔥 Props para controlar bloqueo
                  isVerified={isVerified}
                  openVerificationModal={() => setShowVerificationModal(true)}

                  // Acción real
                  onCreateChallenge={(p) => navigate(`/proyecto/${p.id}/crear-reto`)}

                  icons={{
                    flag: <img src={FlagIcon} alt="Flag" className="w-4 h-4" />,
                    clock: <img src={TimerIcon} alt="Timer" className="w-4 h-4" />,
                    users: <img src={PeopleIcon} alt="People" className="w-4 h-4" />,
                    calendar: <span>📅</span>,
                    location: <span>📍</span>
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200">
              <EmptyState
                icon={<img src={FlagIcon} alt="Flag" className="w-12 h-12" />}
                message="No se encontraron proyectos"
              />
            </div>
          )}
        </>
      ) : (
        <>
          {challengesLoading && filteredChallenges.length === 0 ? (
            <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
              <div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando retos...</p>
            </div>
          ) : filteredChallenges.length > 0 ? (
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Reto</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Proyecto</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Fecha de creación</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Estado</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Participantes</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredChallenges.map((challenge) => (
                    <ChallengeTableRow
                      key={challenge.id}
                      challenge={challenge}
                      onView={(c) => navigate(`/retos/${c.id}`)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200">
              <EmptyState
                icon={<img src={StarIcon} alt="Star" className="w-12 h-12" />}
                message="No se encontraron retos"
              />
            </div>
          )}
        </>
      )}
    </>
  );
}
