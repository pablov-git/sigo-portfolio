import TrophyIcon from "../../../../assets/icons/trophy.svg";

export default function ChallengeRewardSection({ challenge }) {
  const points = challenge?.points ?? 1;

  return (
    <div className="font-body">

      {/* Título grande */}
      <h2 className="text-h2 font-heading font-medium text-neutral-900 mb-6">
        Recompensa
      </h2>

      <div className="flex items-center gap-4 text-neutral-800">

        {/* Icono */}
        <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
          <img src={TrophyIcon} className="w-6 h-6 opacity-90" alt="Puntos" />
        </div>

        {/* Texto */}
        <div>
          <p className="text-body font-medium text-primary-700">
            Puntuación
          </p>

          <p className="text-h3 mt-1 text-neutral-900">
            {points} Punto{points === 1 ? "" : "s"}
          </p>
        </div>
      </div>
    </div>
  );
}
