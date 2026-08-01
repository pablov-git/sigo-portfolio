import { useChallengeStore } from "../../../store/challengeStore";
import { useState, useEffect } from "react";

export default function ChallengeDate() {
  const startDate = useChallengeStore((s) => s.form.startDate);
  const endDate = useChallengeStore((s) => s.form.endDate);
  const updateField = useChallengeStore((s) => s.updateField);

  const [error, setError] = useState("");

  // Validación automática cuando cambian las fechas
  useEffect(() => {
    if (startDate && endDate && endDate < startDate) {
      setError("La fecha de fin no puede ser anterior a la fecha de inicio.");
    } else {
      setError("");
    }
  }, [startDate, endDate]);

  return (
    <div className="bg-white p-6 shadow rounded-xl border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Fecha del reto</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* FECHA DE INICIO */}
        <div>
          <label className="text-sm text-gray-700">Fecha de inicio *</label>
          <input
            type="date"
            className="mt-1 w-full border rounded-lg px-3 py-2"
            value={startDate || ""}
            onChange={(e) => updateField("startDate", e.target.value)}
            required
          />
        </div>

        {/* FECHA DE FIN */}
        <div>
          <label className="text-sm text-gray-700">Fecha de fin *</label>
          <input
            type="date"
            className={`mt-1 w-full border rounded-lg px-3 py-2 ${
              error ? "border-red-500" : ""
            }`}
            value={endDate || ""}
            onChange={(e) => updateField("endDate", e.target.value)}
            min={startDate || ""} // evita elegir fechas inválidas desde el input
            required
          />
        </div>
      </div>

      {/* MENSAJE DE ERROR */}
      {error && (
        <p className="mt-3 text-sm text-red-600 text-center">{error}</p>
      )}
    </div>
  );
}
