import CheckIcon from "../../../../assets/icons/check.svg";

export default function ChallengeAccepted({ challenge, onClose }) {
  if (!challenge) return null;

  return (
    <div
      className="
        fixed inset-0 z-50 flex items-center justify-center
        bg-black/40 backdrop-blur-sm p-4
      "
    >
      <div
        className="
          bg-white w-full max-w-lg rounded-2xl shadow-lg
          p-8 relative text-center font-body
        "
      >
        {/* Cerrar */}
        <button
          className="
            absolute top-4 right-4
            text-neutral-700 hover:text-neutral-900
            text-4xl leading-none cursor-pointer
          "
          onClick={onClose}
        >
          ×
        </button>

        {/* ICONO */}
        <div className="flex justify-center mb-6">
          <div className="w-36 h-36 rounded-full bg-primary-700/20 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-primary-700 flex items-center justify-center">
              <img src={CheckIcon} alt="check" className="w-12 h-12 invert" />
            </div>
          </div>
        </div>

        {/* TÍTULO */}
        <h2 className="text-h2 font-heading text-neutral-900">
          ¡Te has unido a un reto!
        </h2>

        <p className="text-body text-neutral-600 mt-2">
          Prepárate para crear la diferencia entre tu comunidad.
        </p>

        {/* INFO */}
        <div
          className="
            mt-8 border rounded-2xl p-6 text-left
            grid grid-cols-2 gap-y-6 text-neutral-900
          "
        >
          <div>
            <p className="text-medium text-primary-600">Proyecto</p>
            <p className="font-medium font-semibold">{challenge.project}</p>
          </div>

          <div>
            <p className="text-medium text-primary-600">Reto</p>
            <p className="font-medium font-semibold">{challenge.title}</p>
          </div>

          <div>
            <p className="text-medium text-primary-600">Fecha inicio</p>
            <p className="font-medium font-semibold">{challenge.startDate}</p>
          </div>

          <div>
            <p className="text-medium text-primary-600">Fecha validación</p>
            <p className="font-medium font-semibold">{challenge.endDate}</p>
          </div>

          <div>
            <p className="text-medium text-primary-600">Ubicación</p>
            <p className="font-medium font-semibold">{challenge.location}</p>
          </div>

          <div>
            <p className="text-medium text-primary-600">Recompensa</p>
            <p className="font-medium font-semibold">{challenge.reward ?? "1 Punto"}</p>
          </div>
        </div>

        {/* BOTONES */}
        <div className="mt-8 flex flex-col gap-4">
          <button
            className="
              w-full border border-primary-700 text-primary-700
              rounded-xl py-3 hover:bg-primary-50 transition
              cursor-pointer
            "
          >
            Compartir reto
          </button>

          <button
            onClick={onClose}
            className="
              w-full bg-primary-700 text-white rounded-xl py-3
              hover:bg-primary-600 transition
              cursor-pointer
            "
          >
            Ir a mis retos
          </button>
        </div>
      </div>
    </div>
  );
}
