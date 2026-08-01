import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import useAuthStore from "../store/authStore";
import { useParticipationStore } from "../store/participationStore"; 

import { SearchBar } from "../components/common/SearchBar"; 
import { EmptyState } from "../components/common/EmptyState"; 


export default function ParticipationsPage() {
  const navigate = useNavigate();
  const currentUser = useAuthStore((state) => state.currentUser);

  const {
    participations,
    myParticipations,
    fetchAll,
    fetchMine,
    loading,
  } = useParticipationStore();

  const [searchQuery, setSearchQuery] = useState("");

  const isPlatformAdmin = currentUser?.role === "PLATFORM_ADMIN";

  useEffect(() => {
    if (!currentUser) return;

    if (isPlatformAdmin) {
      fetchAll();
    } else {
      fetchMine();
    }
  }, [currentUser]);

  const list = isPlatformAdmin ? participations : myParticipations;

  const filtered = list.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      p.userFirstName?.toLowerCase().includes(q) ||
      p.userLastName?.toLowerCase().includes(q) ||
      p.challengeName?.toLowerCase().includes(q) ||
      p.userEmail?.toLowerCase().includes(q)
    );
  });

  const handleView = (participation) => navigate(`/retos/${participation.challengeId}`);

  return (
    <>
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <button onClick={() => navigate("/")} className="hover:text-gray-900">
          Inicio
        </button>
        <span>›</span>
        <span className="text-gray-900 font-medium">Participaciones</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">Participaciones</h1>
      <p className="text-gray-600 mb-6">
        Gestión y visualización de participaciones de retos
      </p>

      <div className="bg-white border rounded-lg p-6 mb-6">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Buscar usuario o reto…"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                {isPlatformAdmin && (
                  <th className="px-6 py-4 text-left">Usuario</th>
                )}
                <th className="px-6 py-4 text-left">Reto</th>
                <th className="px-6 py-4 text-left">Estado</th>
                <th className="px-6 py-4 text-left">Inicio</th>
                <th className="px-6 py-4 text-left">Completado</th>
                <th className="px-6 py-4 text-left">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  {isPlatformAdmin && (
                    <td className="px-6 py-4">
                      <div className="font-medium">{p.userFirstName} {p.userLastName}</div>
                      <div className="text-gray-500 text-sm">{p.userEmail}</div>
                    </td>
                  )}

                  <td className="px-6 py-4">{p.challengeName}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded text-xs font-medium
                      ${
                        p.completionStatus === "IN_PROGRESS"
                          ? "bg-yellow-100 text-yellow-700"
                          : p.completionStatus === "COMPLETED"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }
                      `}
                    >
                      {p.completionStatus}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : "-"}
                  </td>

                  <td className="px-6 py-4">
                    {p.completionDate
                      ? new Date(p.completionDate).toLocaleDateString()
                      : "—"}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => handleView(p)}
                    >
                      Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState message="No hay participaciones" />
      )}
    </>
  );
}
