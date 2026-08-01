import DefaultAvatar from "../../../../assets/icons/avatar-user.svg";

export default function MyChallengesHeader({
  user,
  metrics = [],
  currentPoints = 0,
  nextLevelPoints = 1,
}) {
  const safeNext = Math.max(1, nextLevelPoints);
  const safeCurrent = Math.max(0, currentPoints);
  const progressPercentage = Math.min(
    100,
    Math.max(0, (safeCurrent / safeNext) * 100)
  );
  const pointsNeeded = Math.max(0, safeNext - safeCurrent);

  const avatarToShow = user?.userImgUrl || DefaultAvatar;
  const level = user?.level ?? 0;
  const name = user?.name ?? "";

  return (
    <section className="w-full bg-neutral-50/60 border border-neutral-200 rounded-xl shadow p-6 md:p-8 font-body">
      {/* Parte superior: avatar + métricas */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        {/* Avatar + nombre + nivel */}
        <div className="flex items-center gap-4 md:gap-6">
          <img
            src={avatarToShow}
            alt="Avatar de usuario"
            className="w-16 h-16 rounded-full object-cover border-2 border-primary-700"
          />
          <div>
            <p className="text-body text-neutral-900 font-semibold">{name}</p>
            <p className="text-small text-neutral-600">Level {level}</p>
          </div>
        </div>

        {/* Métricas: retos completados, pendientes, puntos, insignias */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full md:w-auto flex-1">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="bg-white border border-neutral-200 rounded-xl px-6 py-4 text-center"
            >
              <p className="text-h2 text-neutral-900 font-heading">
                {m.value ?? 0}
              </p>
              <p className="text-small text-neutral-700 mt-1">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Barra de nivel */}
      <div className="mt-6 space-y-2">
        <p className="text-body text-neutral-700">
          <span className="font-semibold">{pointsNeeded} puntos</span> para el
          siguiente nivel
        </p>

        <div className="w-full bg-neutral-200 h-3 rounded-full overflow-hidden">
          <div
            className="h-3 bg-primary-700 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="flex justify-between text-small text-neutral-600">
          <span>{safeCurrent} puntos</span>
          <span>{safeNext} puntos</span>
        </div>
      </div>
    </section>
  );
}
