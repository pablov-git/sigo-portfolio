import CategoryTag from "../../common/challenges/CategoryTag";

export default function ChallengePopup({ challenge, onJoin }) {
  return (
    <div
      className="
        w-80 bg-white rounded-2xl shadow-2xl p-6 font-body
        border border-neutral-300/60
      "
    >
      {/* Etiqueta de categoría */}
      <CategoryTag
        name={challenge.type || "Reto"}
        active={true}
        className="mb-2"
      />

      {/* Título */}
      <h3 className="text-h3 font-heading text-neutral-900 mt-2">
        {challenge.title}
      </h3>

      {/* Descripción */}
      <p className="text-body text-neutral-700 mt-3 leading-relaxed">
        {challenge.description || "Sin descripción"}
      </p>

      {/* Info */}
      <div className="mt-4 space-y-1 text-small text-neutral-700">
        <p>
          <span className="font-medium">Inicio:</span>{" "}
          {challenge.startDate || "—"}
        </p>
        <p>
          <span className="font-medium">Fin:</span>{" "}
          {challenge.endDate || "—"}
        </p>
        <p>
          <span className="font-medium">Lugar:</span>{" "}
          {challenge.location || "—"}
        </p>
      </div>

      {/* Botón */}
      <button
        onClick={onJoin}
        className="
          mt-5 w-full rounded-xl cursor-pointer transition
          bg-primary-700 text-white py-2.5 text-button
          hover:bg-primary-600 hover:opacity-85
        "
      >
        Unirme al reto
      </button>
    </div>
  );
}
