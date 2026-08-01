import BadgeCard from "./BadgeCard";
import useAuthStore from "../../store/authStore";

import insigniaNovato from "../../assets/badges/insigniaNovato.svg";
import insigniaActivo from "../../assets/badges/insigniaActivo.svg";
import insigniaAvanzado from "../../assets/badges/insigniaAvanzado.svg";
import insigniaDesactivada from "../../assets/badges/insigniaDesactivada.svg";

export default function BadgeList() {
  const { currentUser } = useAuthStore();
  
  const level = currentUser?.level || 1; // Nivel desde authStore, si da error, usar 1 por defecto

  // Lista en orden de desbloqueo
  const badges = [
    { name: "Novato", icon: insigniaNovato },
    { name: "Activo", icon: insigniaActivo },
    { name: "Avanzado", icon: insigniaAvanzado },
    { name: "Experto", icon: insigniaDesactivada },
    { name: "Leyenda", icon: insigniaDesactivada },
  ];

  // Cuántas insignias desbloquear
  const unlockedCount = Math.min(level, badges.length);

  return (
    <div className="bg-neutral-50/60 p-6 rounded-xl shadow border border-neutral-100 space-y-4 font-body">
      <h3 className="text-h2 text-neutral-900 font-heading">Mis insignias</h3>

      <div className="flex gap-4 pb-2 justify-center flex-wrap">
        {badges.map((badge, i) => (
          <BadgeCard
            key={i}
            name={badge.name}
            icon={i < unlockedCount ? badge.icon : insigniaDesactivada}
            blocked={i >= unlockedCount}
          />
        ))}
      </div>
    </div>
  );
}
