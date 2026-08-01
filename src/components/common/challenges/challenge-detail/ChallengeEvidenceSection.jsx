export default function ChallengeEvidenceSection({ challenge }) {
  const evidence = challenge?.requiredEvidence || {};

  const photosCount =
    evidence.photosCount ??
    evidence.photos?.minCount ??
    3;

  const geolocationRequired =
    evidence.geolocationRequired ?? evidence.geolocation?.enabled ?? true;

  const descriptionRequired =
    evidence.descriptionRequired ?? evidence.description?.enabled ?? true;

  return (
    <div className="font-body">

      {/* Título grande */}
      <h2 className="text-h2 font-heading font-medium text-neutral-900 mb-6">
        Evidencias requeridas
      </h2>

      <div className="space-y-6 text-neutral-700">

        {/* Fotos */}
        <div>
          <p className="text-h3 font-medium text-primary-700">
            Fotos
          </p>
          <p className="text-body text-neutral-700 leading-relaxed mt-2">
            {photosCount
              ? `Subir ${photosCount} fotos`
              : "Subir fotos del reto"}
          </p>
        </div>

        {/* Geolocalización */}
        {geolocationRequired && (
          <div>
            <p className="text-h3 font-medium text-primary-700">
              Geolocalización
            </p>
            <p className="text-body text-neutral-700 leading-relaxed mt-2">
              Activar geolocalización
            </p>
          </div>
        )}

        {/* Descripción del reto */}
        {descriptionRequired && (
          <div>
            <p className="text-h3 font-medium text-primary-700">
              Descripción del reto
            </p>
            <p className="text-body text-neutral-700 leading-relaxed mt-2">
              Escribir una breve descripción del desarrollo del reto
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
