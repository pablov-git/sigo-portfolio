import MetricCard from "./MetricCard";

export default function UserLevels({
  level,
  currentPoints = 0,
  nextLevelPoints = 1,
  metrics = [],
}) {
  const safeNext = Math.max(1, nextLevelPoints);
  const safeCurrent = Math.max(0, currentPoints);
  const progressPercentage = Math.min(
    100,
    Math.max(0, (safeCurrent / safeNext) * 100)
  );
  const pointsNeeded = Math.max(0, safeNext - safeCurrent);

  return (
    <div className="bg-neutral-50/60 p-6 rounded-xl shadow border border-neutral-100 space-y-6 font-body">

      <div className="flex flex-col items-start">
        <h2 className="text-h2 text-neutral-900 font-heading">Mi nivel</h2>
        <p className="text-h3 text-primary-700 font-semibold mt-4">
          Nivel {level}
        </p>
      </div>

      <p className="text-body text-neutral-700">
        <span className="font-semibold">{pointsNeeded} puntos</span> para el siguiente nivel
      </p>

      {/* PROGRESS BAR */}
      <div className="space-y-1">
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

      {/* MÉTRICAS */}
      <div className="grid grid-cols-3 gap-4">
        {metrics.map((m) => (
          <MetricCard
            key={m.label}
            icon={m.icon}
            value={m.value}
            label={m.label}
          />
        ))}
      </div>
    </div>
  );
}
