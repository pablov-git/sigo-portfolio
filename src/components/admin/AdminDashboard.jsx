import { useState, useEffect, useMemo } from 'react';
import useAuthStore from '../../store/authStore';
import { useUserStore } from '../../store/userStore';
import { useProjectStore } from '../../store/projectStore';
import { useOrganizationStore } from '../../store/organizationStore';
import DeleteIcon from '../../assets/icons/trash-2.svg';
import EditIcon from '../../assets/icons/material-symbols_edit-outline-rounded.svg';

/* -----------------------------------------------------------
   SEARCH BAR (misma que pediste)
-------------------------------------------------------------- */
export const SearchBar = ({ placeholder, value, onChange, icon }) => {
  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
        {icon || <span>🔍</span>}
      </div>
      <input
        type="text"
        placeholder={placeholder || "Buscar..."}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />
    </div>
  );
};

/* -----------------------------------------------------------
   COMPONENTES PEQUEÑOS (estilo PARTE 1)
-------------------------------------------------------------- */
const StatCard = ({ label, value, change, changeType = 'positive' }) => (
  <div className="bg-white rounded-lg p-6 border border-gray-200">
    <div className="text-3xl font-bold text-gray-900">{value}</div>
    <div className="text-sm text-gray-600">{label}</div>
    {change && (
      <div
        className={`text-sm mt-2 ${
          changeType === 'positive'
            ? 'text-green-600'
            : changeType === 'warning'
            ? 'text-yellow-600'
            : 'text-red-600'
        }`}
      >
        {change}
      </div>
    )}
  </div>
);

const TabButton = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 font-medium text-sm transition-colors ${
      isActive
        ? 'text-green-600 border-b-2 border-green-600'
        : 'text-gray-600 hover:text-gray-900'
    }`}
  >
    {label}
  </button>
);

/* -----------------------------------------------------------
   PAGINADOR (reutilizable)
-------------------------------------------------------------- */
const Paginator = ({ totalItems, itemsPerPage, currentPage, setCurrentPage }) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
    if (currentPage < 1) setCurrentPage(1);
  }, [currentPage, totalPages, setCurrentPage]);

  const prev = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const next = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

  return (
    <div className="flex items-center justify-between mt-4">
      <button
        onClick={prev}
        disabled={currentPage === 1}
        className={`px-3 py-1 rounded-md ${
          currentPage === 1 ? 'bg-gray-200 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        Anterior
      </button>

      <div className="text-sm text-gray-700">
        Página {currentPage} de {totalPages}
      </div>

      <button
        onClick={next}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 rounded-md ${
          currentPage === totalPages ? 'bg-gray-200 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        Siguiente
      </button>
    </div>
  );
};

/* -----------------------------------------------------------
   TABLAS (mismo estilo de la Parte 1; ITEMS_PER_PAGE = 5)
-------------------------------------------------------------- */

const ITEMS_PER_PAGE = 5;

const getStatusColorClasses = (status) => {
  switch (status) {
    case 'Activo':
      return 'bg-green-100 text-green-800';
    case 'Pendiente':
      return 'bg-yellow-100 text-yellow-800';
    case 'Suspendido':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

/* ----------------------- USERS TABLE ---------------------- */
const UsersTable = ({ users, onVerify, refresh, searchTerm }) => {
  const [page, setPage] = useState(1);
  const { deleteUser } = useUserStore(); // ← IMPORTANTE

  // reset pagina al cambiar búsqueda
  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  // recalc pages if users length changes
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil((users?.length || 0) / ITEMS_PER_PAGE));
    if (page > totalPages) setPage(totalPages);
  }, [users, page]);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const current = (users || []).slice(start, start + ITEMS_PER_PAGE);

  const handleVerify = async (id) => {
    try {
      const res = await onVerify(id);
      if (res && res.success !== false) {
        if (typeof refresh === 'function') refresh();
      }
    } catch (err) {
      console.error('Error verificando usuario:', err);
    }
  };

  const handleDelete = async (id, name) => {
    const ok = window.confirm(`¿Seguro que deseas eliminar al usuario "${name}"? Esta acción no se puede deshacer.`);
    if (!ok) return;

    try {
      const res = await deleteUser(id);
      if (res.success) {
        refresh(); // recarga la lista real del backend
      }
    } catch (err) {
      console.error("Error eliminando usuario:", err);
    }
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <table className="w-full text-gray-900">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-4 text-left"><input type="checkbox" className="rounded" /></th>
            <th className="px-6 py-4 text-left text-sm font-semibold">NOMBRE</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">ESTADO</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">ROL</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">FECHA</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {current.map((user) => (
            <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-6 py-4"><input type="checkbox" className="rounded" /></td>
              <td className="px-6 py-4 text-sm font-medium">{user.name}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColorClasses(user.status)}`}>
                  {user.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm">{user.role}</td>
              <td className="px-6 py-4 text-sm">{user.date}</td>
              <td className="px-6 py-4 flex gap-2">
                {!user.verified && (
                  <button
                    onClick={() => handleVerify(user.id)}
                    className="p-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
                  >
                    ✔ Verificar
                  </button>
                )}

                {/* EDITAR */}
                <button className="p-2 hover:bg-gray-200 rounded-lg">
                  <img src={EditIcon} alt="edit" />
                </button>

                {/* ELIMINAR */}
                <button
                  onClick={() => handleDelete(user.id, user.name)}
                  className="p-2 hover:bg-red-100 rounded-lg text-red-600"
                >
                  <img src={DeleteIcon} alt="delete" className="w-5 h-5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="px-6 py-4">
        <Paginator
          totalItems={users?.length || 0}
          itemsPerPage={ITEMS_PER_PAGE}
          currentPage={page}
          setCurrentPage={setPage}
        />
      </div>
    </div>
  );
};

/* ----------------------- PROJECTS TABLE ---------------------- */
const ProjectsTable = ({ projects, onVerifyProject, refresh, searchTerm }) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil((projects?.length || 0) / ITEMS_PER_PAGE));
    if (page > totalPages) setPage(totalPages);
  }, [projects, page]);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const current = (projects || []).slice(start, start + ITEMS_PER_PAGE);

  const handleVerify = async (id) => {
    try {
      const res = await onVerifyProject(id);
      if (res && res.success !== false) {
        if (typeof refresh === 'function') refresh();
      }
    } catch (err) {
      console.error('Error verificando proyecto:', err);
    }
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <table className="w-full text-gray-900">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-4 text-left"><input type="checkbox" className="rounded" /></th>
            <th className="px-6 py-4 text-sm font-semibold text-left">NOMBRE</th>
            <th className="px-6 py-4 text-sm font-semibold text-left">ESTADO</th>
            <th className="px-6 py-4 text-sm font-semibold text-left">RETOS</th>
            <th className="px-6 py-4 text-sm font-semibold text-left">FECHA</th>
            <th className="px-6 py-4 text-sm font-semibold text-left">ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {current.map((project) => (
            <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-6 py-4"><input type="checkbox" className="rounded" /></td>
              <td className="px-6 py-4 text-sm font-medium">{project.name}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColorClasses(project.status)}`}>
                  {project.status}
                </span>
              </td>
              <td className="px-6 py-4">{project.projects}</td>
              <td className="px-6 py-4">{project.date}</td>
              <td className="px-6 py-4 flex gap-2">
                {!project.verified && (
                  <button
                    onClick={() => handleVerify(project.id)}
                    className="p-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
                  >
                    ✔ Verificar
                  </button>
                )}
                <button className="p-2 hover:bg-gray-200 rounded-lg">
                  <img src={EditIcon} alt="edit" />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded-lg text-red-600">🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="px-6 py-4">
        <Paginator
          totalItems={projects?.length || 0}
          itemsPerPage={ITEMS_PER_PAGE}
          currentPage={page}
          setCurrentPage={setPage}
        />
      </div>
    </div>
  );
};

/* ----------------------- GENERIC TABLE (ONGs / Empresas) ---------------------- */
const GenericTable = ({ data, searchTerm }) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil((data?.length || 0) / ITEMS_PER_PAGE));
    if (page > totalPages) setPage(totalPages);
  }, [data, page]);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const current = (data || []).slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <table className="w-full text-gray-900">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-4 text-left"><input type="checkbox" className="rounded" /></th>
            <th className="px-6 py-4 text-left text-sm font-semibold">NOMBRE</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">ESTADO</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">PROYECTOS</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">FECHA</th>
            <th className="px-6 py-4 text-left text-sm font-semibold">ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {current.map((item, idx) => (
            <tr key={item.id ?? idx} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-6 py-4"><input type="checkbox" className="rounded" /></td>
              <td className="px-6 py-4 text-sm font-medium">{item.name}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColorClasses(item.status)}`}>
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4">{item.projects}</td>
              <td className="px-6 py-4">{item.date}</td>
              <td className="px-6 py-4 flex gap-2">
                <button className="p-2 hover:bg-gray-200 rounded-lg">
                  <img src={EditIcon} alt="edit" />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded-lg text-red-600">🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="px-6 py-4">
        <Paginator
          totalItems={data?.length || 0}
          itemsPerPage={ITEMS_PER_PAGE}
          currentPage={page}
          setCurrentPage={setPage}
        />
      </div>
    </div>
  );
};

/* -----------------------------------------------------------
   COMPONENTE PRINCIPAL
-------------------------------------------------------------- */

export default function AdminDashboard() {
  const { currentUser, isLoading: authLoading } = useAuthStore();

  const {
    fetchUsers,
    users: storeUsers,
    verify,
    isLoading: usersLoading,
    error: usersError
  } = useUserStore();

  const {
    fetchProjects,
    projects: storeProjects,
    verifyProject,
    loading: projectsLoading,
    error: projectsError,
  } = useProjectStore();

  const {
    organizations: storeOrganizations,
    fetchOrganizations,
    loading: orgLoading,
    error: orgError
  } = useOrganizationStore();

  const [activeTab, setActiveTab] = useState('usuarios');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
    fetchProjects();
    fetchOrganizations();
  }, [fetchUsers, fetchProjects, fetchOrganizations]);

  /* ----------------------------
     ESTADÍSTICAS CON useMemo
  ---------------------------- */
  const stats = useMemo(() => {
    const usersArray = storeUsers || [];
    const projectsArray = storeProjects || [];

    const totalUsers = usersArray.length;
    const activeProjects = projectsArray.filter(p => p.isActive).length;
    const pendingUsers = usersArray.filter(u => !u.verified).length;
    const totalChallenges = projectsArray.reduce((acc, p) => acc + (p.totalChallenges ?? 0), 0);

    return { totalUsers, activeProjects, pendingUsers, totalChallenges };
  }, [storeUsers, storeProjects]);

  /* ----------------------------
     DATOS TABLAS (con filtro seguro)
  ---------------------------- */
  const safeMatch = (text) => (text || "").toLowerCase().includes(searchTerm.toLowerCase());

  const displayUsers = useMemo(() => {
    const usersArray = storeUsers || [];
    return usersArray
      .map((u) => ({
        id: u.id,
        name: `${u.firstName} ${u.lastName}`,
        status: u.verified ? 'Activo' : 'Pendiente',
        verified: u.verified,
        role:
          u.role === 'USER' ? 'Usuario' :
          u.role === 'ONG_ADMIN' ? 'ONG' : u.role === 'SPONSOR' ? 'Empresa' : 'Admin',
        date: u.signupDate ? new Date(u.signupDate).toISOString().split("T")[0] : '—',
      }))
      .filter((item) => safeMatch(item.name) || safeMatch(item.role) || safeMatch(item.status));
  }, [storeUsers, searchTerm]);

  const displayProjects = useMemo(() => {
    const projectsArray = storeProjects || [];
    return projectsArray
      .map((p) => ({
        id: p.id,
        name: p.projectName,
        status: p.isVerified ? 'Activo' : 'Pendiente',
        verified: p.isVerified,
        projects: p.totalChallenges ?? 0,
        date: p.startDate ? new Date(p.startDate).toISOString().split("T")[0] : '—',
      }))
      .filter((item) => safeMatch(item.name) || safeMatch(String(item.projects)) || safeMatch(item.status));
  }, [storeProjects, searchTerm]);

  const displayOngs = useMemo(() => {
    const orgArray = storeOrganizations || [];
    const projectsArray = storeProjects || [];
    return orgArray
      .map((org) => ({
        id: org.id,
        name: org.organizationName,
        status: org.verified ? 'Activo' : 'Pendiente',
        projects: projectsArray.filter(p => p.ownerId && org.members?.some(m => m.id === p.ownerId)).length,
        date: org.createdAt ? new Date(org.createdAt).toISOString().split("T")[0] : '—',
      }))
      .filter((item) => safeMatch(item.name) || safeMatch(item.status));
  }, [storeOrganizations, storeProjects, searchTerm]);

  const companies = useMemo(() => [
    { id: 1, name: 'TechCorp', status: 'Activo', projects: 8, date: '2023-10-22' },
  ].filter((c) => safeMatch(c.name)), [searchTerm]);

  if (authLoading || usersLoading || projectsLoading || orgLoading) {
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

  if (usersError || projectsError || orgError) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-600 text-lg">
          Error: {usersError || projectsError || orgError}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Panel de Administrador</h1>
          <p className="text-gray-600 mt-1">Bienvenido, gestioná la plataforma desde aquí.</p>
        </div>
        <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600">
          Datos de demostración
        </span>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Usuarios" value={stats.totalUsers} change="+5.2%" />
        <StatCard label="Proyectos Activos" value={stats.activeProjects} change="+1.8%" />
        <StatCard label="Pendientes" value={stats.pendingUsers} change="+3 esta semana" changeType="warning" />
        <StatCard label="Retos Completados" value={stats.totalChallenges} change="+12.5%" />
      </div>

      <div className="bg-white rounded-lg">
        <div className="border-b border-gray-200 px-6 pt-6">
          <div className="flex gap-8">
            <TabButton label="Usuarios" isActive={activeTab === 'usuarios'} onClick={() => setActiveTab('usuarios')} />
            <TabButton label="ONGs" isActive={activeTab === 'ongs'} onClick={() => setActiveTab('ongs')} />
            <TabButton label="Empresas" isActive={activeTab === 'empresas'} onClick={() => setActiveTab('empresas')} />
            <TabButton label="Proyectos" isActive={activeTab === 'proyectos'} onClick={() => setActiveTab('proyectos')} />
          </div>
        </div>

        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
            <SearchBar
              placeholder="Buscar por nombre, estado, rol..."
              value={searchTerm}
              onChange={setSearchTerm}
            />
          </div>
        </div>

        <div className="px-6 py-4">
          {activeTab === 'usuarios' && (
            <UsersTable users={displayUsers} onVerify={verify} refresh={fetchUsers} searchTerm={searchTerm} />
          )}
          {activeTab === 'ongs' && <GenericTable data={displayOngs} searchTerm={searchTerm} />}
          {activeTab === 'empresas' && <GenericTable data={companies} searchTerm={searchTerm} />}
          {activeTab === 'proyectos' && (
            <ProjectsTable projects={displayProjects} onVerifyProject={verifyProject} refresh={fetchProjects} searchTerm={searchTerm} />
          )}
        </div>
      </div>
    </>
  );
}
