import { useChallengeStore } from "../../../store/challengeStore";

export default function ChallengeLocation() {
  const locationName = useChallengeStore((s) => s.form.locationName);
  const updateField = useChallengeStore((s) => s.updateField);

  return (
    <div className="bg-white p-6 shadow rounded-xl border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Ubicación</h2>

      <label className="text-sm text-gray-700">Ubicación del reto *</label>
      <input
        type="text"
        className="mt-1 w-full border rounded-lg px-3 py-2"
        placeholder="Calle, Ciudad, País"
        value={locationName || ""}
        onChange={(e) => updateField("locationName", e.target.value)}
      />
    </div>
  );
}
