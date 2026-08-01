export default function ChallengeInstructions({ challenge }) {
  const instructions =
    Array.isArray(challenge?.instructions) && challenge.instructions.length > 0
      ? challenge.instructions
      : [
          "Recolectar residuos y basura del parque",
          "Plantar especies nativas",
          "Documentar el antes, durante y después (3 fotos)",
        ];

  return (
    <div className="font-body">
      {/* Título */}
      <h2 className="text-h2 font-heading font-medium text-neutral-900 mb-6">
        Instrucciones
      </h2>

      {/* Lista */}
      <ol className="list-decimal list-inside space-y-2 text-h3 text-neutral-700 leading-relaxed">
        {instructions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>
    </div>
  );
}
