// 🔹 ValidationsPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import useAuthStore from '../../store/authStore';
import { useParticipationStore } from '../../store/participationStore';

import { StatCard } from '../common/StatCard';
import { SearchBar } from '../common/SearchBar';
import { FilterDropdown } from '../common/FilterDropdown';
import { TabNavigation } from '../common/TabNavigation';
import { EmptyState } from '../common/EmptyState';

import { ValidationTableRow } from './ValidationTableRow';
import { ValidationStatusBadge } from './ValidationStatusBadge';

import TimerIcon from '../../assets/icons/material-symbols_timer-outline-rounded.svg';
import StarIcon from '../../assets/icons/star.svg';
import FlagIcon from '../../assets/icons/flag.svg';
import PeopleIcon from '../../assets/icons/charm_people.svg';

export default function ValidationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const currentUser = useAuthStore((state) => state.currentUser);
  const { 
    pendingOng, 
    pendingAdmin,
    participations,
    fetchPendingOng, 
    fetchPendingAdmin,
    fetchAll,
    validateAsOng,
    validateAsAdmin,
    rejectAsOng,
    rejectAsAdmin,
    loading 
  } = useParticipationStore();
  
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'pendientes');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [challengeFilter, setChallengeFilter] = useState('');

  const isAdmin = ['ONG_ADMIN', 'PLATFORM_ADMIN'].includes(currentUser?.role);
  const isOngAdmin = currentUser?.role === 'ONG_ADMIN';

  useEffect(() => {
  if (!currentUser) return;

  if (isOngAdmin) {
    fetchPendingOng();
  } else if (isAdmin) {
    fetchPendingAdmin();
    fetchAll(); // Solo ADMIN puede ver todas
  }
}, [currentUser]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const pendingOngArray = Array.isArray(pendingOng) ? pendingOng : [];
  const pendingAdminArray = Array.isArray(pendingAdmin) ? pendingAdmin : [];
  const allValidationsArray = Array.isArray(participations) ? participations : [];

  let currentValidations = [];

  if (activeTab === 'pendientes') {
    currentValidations = isOngAdmin ? pendingOngArray : pendingAdminArray;
  } 
  else if (activeTab === 'aprobadas') {
    currentValidations = allValidationsArray.filter((v) =>
      v.validationStatus?.includes('VALIDATED') ||
      v.validationStatus?.includes('APPROVED')
    );
  } 
  else if (activeTab === 'rechazadas') {
    currentValidations = allValidationsArray.filter((v) =>
      v.validationStatus?.includes('REJECTED')
    );
  } 
  else {
    currentValidations = allValidationsArray;
  }

  const filteredValidations = currentValidations.filter((v) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      v.userFirstName?.toLowerCase().includes(q) ||
      v.userLastName?.toLowerCase().includes(q) ||
      v.challengeName?.toLowerCase().includes(q) ||
      v.userEmail?.toLowerCase().includes(q);

    const matchesStatus = !statusFilter || v.validationStatus === statusFilter;
    const matchesChallenge = !challengeFilter || v.challengeName === challengeFilter;

    return matchesSearch && matchesStatus && matchesChallenge;
  });

  const totalPending = isOngAdmin ? pendingOngArray.length : pendingAdminArray.length;
  const totalApproved = allValidationsArray.filter((v) =>
    v.validationStatus?.includes('VALIDATED') ||
    v.validationStatus?.includes('APPROVED')
  ).length;
  const totalRejected = allValidationsArray.filter((v) =>
    v.validationStatus?.includes('REJECTED')
  ).length;

  const totalPoints = allValidationsArray
    .filter((v) =>
      v.validationStatus?.includes('VALIDATED') ||
      v.validationStatus?.includes('APPROVED')
    )
    .reduce((sum, v) => sum + (v.pointsEarned || v.challengePoints || 0), 0);

  const tabs = [
    { id: 'pendientes', label: `Pendientes (${totalPending})` },
    { id: 'aprobadas', label: `Aprobadas (${totalApproved})` },
    { id: 'rechazadas', label: `Rechazadas (${totalRejected})` },
    { id: 'todas', label: 'Todas' },
  ];

  const statusOptions = [
    { value: 'PENDING_ONG_VALIDATION', label: 'Pendiente ONG' },
    { value: 'PENDING_ADMIN_VALIDATION', label: 'Pendiente Admin' },
    { value: 'VALIDATED_BY_ONG', label: 'Validada por ONG' },
    { value: 'VALIDATED_BY_ADMIN', label: 'Validada por Admin' },
    { value: 'REJECTED_BY_ONG', label: 'Rechazada por ONG' },
    { value: 'REJECTED_BY_ADMIN', label: 'Rechazada por Admin' },
  ];

  const uniqueChallenges = [...new Set(allValidationsArray.map((v) => v.challengeName))];
  const challengeOptions = uniqueChallenges.map((name) => ({ value: name, label: name }));

  const handleApprove = async (validation) => {
    try {
      if (isOngAdmin) await validateAsOng(validation.id);
      else await validateAsAdmin(validation.id);

      fetchAll();
    } catch (err) {
      console.error(err);
      alert('Error al aprobar la validación');
    }
  };

  const handleReject = async (validation) => {
    const reason = prompt('Ingrese el motivo del rechazo:');
    if (!reason) return;

    try {
      if (isOngAdmin) await rejectAsOng(validation.id, reason);
      else await rejectAsAdmin(validation.id, reason);

      fetchAll();
    } catch (err) {
      console.error(err);
      alert('Error al rechazar la validación');
    }
  };

  const handleView = (validation) => {
    navigate(`/retos/${validation.challengeId}`);
  };

  return (
    <>
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <button onClick={() => navigate('/')} className="hover:text-gray-900">
          Inicio
        </button>
        <span>›</span>
        <span className="text-gray-900 font-medium">Validaciones</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">Validaciones</h1>
      <p className="text-gray-600 mb-6">Gestiona las validaciones de los retos completados</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<img src={TimerIcon} />} label="Pendientes" value={totalPending} />
        <StatCard icon={<img src={StarIcon} />} label="Aprobadas" value={totalApproved} />
        <StatCard icon={<img src={FlagIcon} />} label="Rechazadas" value={totalRejected} />
        <StatCard icon={<img src={PeopleIcon} />} label="Puntos otorgados" value={totalPoints} />
      </div>

      <div className="bg-white border rounded-lg p-6 mb-6">
        <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />

        <div className="flex gap-4 mt-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Buscar..." />

          {activeTab === 'todas' && (
            <FilterDropdown label="Estado" value={statusFilter} onChange={setStatusFilter} options={statusOptions} />
          )}

          <FilterDropdown label="Reto" value={challengeFilter} onChange={setChallengeFilter} options={challengeOptions} />
        </div>
      </div>

      {filteredValidations.length > 0 ? (
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-6 py-4 text-left">Usuario</th>
                <th className="px-6 py-4 text-left">Reto</th>
                <th className="px-6 py-4 text-left">Fecha</th>
                <th className="px-6 py-4 text-left">Estado</th>
                <th className="px-6 py-4 text-left">Puntos</th>
                <th className="px-6 py-4 text-left">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredValidations.map((v) => (
                <ValidationTableRow
                  key={v.id}
                  validation={v}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onView={handleView}
                />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState icon={<img src={TimerIcon} />} message="No hay validaciones" />
      )}
    </>
  );
}
