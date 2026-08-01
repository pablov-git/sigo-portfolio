import { useChallengeStore } from "../../../store/challengeStore";

export default function ChallengeInstructions() {
  const { form, updateField } = useChallengeStore();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        Instrucciones del reto
      </h2>

      <label className="block text-sm font-medium text-gray-600 mb-1">
        Instrucciones *(obligatorio)*
      </label>

      <textarea
        value={form.instructions}
        onChange={(e) => updateField("instructions", e.target.value)}
        className="w-full border rounded-lg p-3 h-32 focus:ring-2 focus:ring-green-600"
        placeholder="Describe claramente qué deben hacer los participantes..."
      />
    </div>
  );
}
