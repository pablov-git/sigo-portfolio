import ChallengeCard from "./ChallengeCard";

export default function ChallengeList({ challenges }) {
  if (challenges.length === 0) {
    return (
      <div className="col-span-full text-center py-12 text-neutral-600">
        <h3 className="text-h3 font-heading text-neutral-900">
          No se encontraron retos
        </h3>
        <p className="text-body mt-2">
          Intenta ajustar tus filtros o tu búsqueda.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {challenges.map((challenge) => (
        <ChallengeCard key={challenge.id} challenge={challenge} />
      ))}
    </div>
  );
}
