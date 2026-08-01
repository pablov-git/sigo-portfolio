import { useChallengeStore } from "../../../store/challengeStore";

export default function ChallengeRequirements() {
  const isGeolocationRequired = useChallengeStore(
    (s) => s.form.isGeolocationRequired
  );
  const validationCriteria = useChallengeStore(
    (s) => s.form.validationCriteria
  );
  const updateField = useChallengeStore((s) => s.updateField);

  const options = [
    "Geolocalización activada",
    "Fotografías",
    "Descripción de texto",
  ];

  // Construimos array de extras ADEMÁS de geolocalización
  const extraCriteria = validationCriteria
    ? validationCriteria.split(",").map((x) => x.trim())
    : [];

  const toggleExtra = (label) => {
    // Caso especial: geolocalización va en su campo propio
    if (label === "Geolocalización activada") {
      updateField("isGeolocationRequired", !isGeolocationRequired);
      return;
    }

    let updated;

    if (extraCriteria.includes(label)) {
      updated = extraCriteria.filter((x) => x !== label);
    } else {
      updated = [...extraCriteria, label];
    }

    updateField("validationCriteria", updated.join(", "));
  };

  return (
    <div className="bg-white p-6 shadow rounded-xl border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Requisitos de evidencia</h2>

      <p className="text-sm text-gray-700">Tipos de evidencia requerida</p>

      <div className="mt-3 space-y-2">
        {options.map((item) => {
          const isChecked =
            item === "Geolocalización activada"
              ? isGeolocationRequired
              : extraCriteria.includes(item);

          return (
            <label key={item} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="w-4 h-4"
                checked={isChecked}
                onChange={() => toggleExtra(item)}
              />
              <span className="text-gray-700 text-sm">{item}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
