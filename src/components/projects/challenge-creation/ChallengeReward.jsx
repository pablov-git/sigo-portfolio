import { useChallengeStore } from "../../../store/challengeStore";
import LockIcon from "../../../assets/icons/lock-closed.svg";

export default function ChallengeReward() {
  const pointsReward = useChallengeStore((s) => s.form.pointsReward);
  const updateField = useChallengeStore((s) => s.updateField);

  const isLocked = true;

  return (
    <div className="bg-white p-6 shadow rounded-xl border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Recompensa</h2>

      <label className="text-sm text-gray-700">Puntos *</label>

      <div className="relative mt-1">
        <input
          type="number"
          value={pointsReward}
          disabled={isLocked}
          onChange={(e) => updateField("pointsReward", Number(e.target.value))}
          className={`w-full border rounded-lg px-3 py-2 pr-10 ${
            isLocked ? "bg-gray-100 cursor-not-allowed text-gray-600" : ""
          }`}
          min={1}
        />

        {isLocked && (
          <img
            src={LockIcon}
            className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 opacity-60"
            alt="locked"
          />
        )}
      </div>
    </div>
  );
}
