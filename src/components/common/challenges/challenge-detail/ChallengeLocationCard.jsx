export default function ChallengeLocationCard({ challenge, children }) {
  if (!challenge) return null;

  return (
    <div className="font-body">
      <h2 className="text-h2 font-heading font-medium text-neutral-900 mb-5">
        Ubicación
      </h2>

      <p className="text-h3 text-neutral-700 leading-relaxed mb-4">
        {challenge.locationName ||
          challenge.address ||
          "Ubicación no especificada"}
      </p>

      {children}
    </div>
  );
}
