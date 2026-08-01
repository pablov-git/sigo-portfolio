import { useChallengeStore } from "../../../store/challengeStore";

export default function ChallengeInformation() {
  const projectId = useChallengeStore((s) => s.form.projectId);

  return (
    <div className="bg-white p-6 shadow rounded-xl border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Información del proyecto</h2>

      <label className="text-sm text-gray-700">Proyecto *</label>
      <select
        className="mt-1 w-full border rounded-lg px-3 py-2"
        disabled
      >
        <option>
          {projectId
            ? `Proyecto ID: ${projectId}`
            : "Se asignará al proyecto actual"}
        </option>
      </select>
    </div>
  );
}
