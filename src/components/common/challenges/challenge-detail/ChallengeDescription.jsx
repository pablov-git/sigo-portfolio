import CategoryTag from "../CategoryTag";

export default function ChallengeDescription({ challenge }) {
  if (!challenge) return null;

  return (
    <div className="mt-6 font-body">

      {/* Tipo */}
      <CategoryTag
        name={challenge.type}
        active={true}
        className="mb-3"
      />

      {/* Título */}
      <h1 className="text-h2 font-heading text-neutral-900 mt-2">
        {challenge.title}
      </h1>

      {/* Descripción */}
      <p className="text-body text-neutral-700 mt-2 max-w-3xl">
        {challenge.description}
      </p>

      {/* Información del reto */}
      <div
        className="
          mt-6 p-4 rounded-xl shadow-sm max-w-lg
          border border-neutral-300/60 bg-white
        "
      >
        <h2 className="text-h3 font-heading text-neutral-900 mb-3">
          Información del reto
        </h2>

        <div className="flex flex-col gap-2 text-neutral-700 text-body">
          <p>
            <span className="font-medium">Fecha inicio:</span>{" "}
            {challenge.startDate}
          </p>

          <p>
            <span className="font-medium">Fecha fin:</span>{" "}
            {challenge.endDate}
          </p>

          <p>
            <span className="font-medium">Puntuación:</span>{" "}
            {challenge.points ?? "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
