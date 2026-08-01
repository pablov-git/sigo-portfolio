import MyChallengeCard from "./MyChallengeCard";

export default function MyChallengesList({ challenges }) {
  if (challenges.length === 0) {
    return (
      <div className="text-center py-16 text-neutral-600">
        <h3 className="text-h3 font-heading text-neutral-900">
          No hay retos en esta sección
        </h3>
        <p className="text-body mt-2">
          Prueba con otro estado, categoría o búsqueda.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {challenges.map((c) => (
        <MyChallengeCard key={c.id} challenge={c} />
      ))}
    </div>
  );
}
