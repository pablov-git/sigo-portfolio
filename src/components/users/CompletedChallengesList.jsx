import CompletedChallengeCard from "./CompletedChallengeCard";

export default function CompletedChallengesList({
  completed = [],
  pendingValidation = [],
}) {
  return (
    <div className="bg-neutral-50/60 p-6 rounded-xl shadow border border-neutral-100 font-body">

      <h2 className="text-h2 text-neutral-900 font-heading mb-4">
        Retos completados
      </h2>

      {/* PENDIENTES */}
      <section className="mb-6">
        <h3 className="text-h3 text-primary-700 font-semibold mb-2">
          Pendientes de validación
        </h3>

        {pendingValidation.length === 0 ? (
          <p className="text-small text-neutral-600 px-2">
            No tienes retos pendientes.
          </p>
        ) : (
          <div className="space-y-3 px-2">
            {pendingValidation.map((p) => (
              <CompletedChallengeCard
                key={p.id}
                title={p.challengeName}
                date={formatDate(p.completionDate)}
                pending
              />
            ))}
          </div>
        )}
      </section>

      {/* COMPLETADOS */}
      <section>
        <h3 className="text-h3 text-primary-700 font-semibold mb-2">
          Completados y validados
        </h3>

        {completed.length === 0 ? (
          <p className="text-small text-neutral-600 px-2">
            Aún no tienes retos validados.
          </p>
        ) : (
          <div className="space-y-3 px-2">
            {completed.map((p) => (
              <CompletedChallengeCard
                key={p.id}
                title={p.challengeName}
                date={formatDate(p.completionDate)}
              />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

function formatDate(dateString) {
  if (!dateString) return "";
  const d = new Date(dateString);
  return d.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
