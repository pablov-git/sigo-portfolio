import React from "react";

export default function SentChallengeMessage({ onClose }) {
  const handleViewProfile = () => console.log("Ver mi perfil");
  const handleGoToMap = () => console.log("Volver al mapa");
  const handleShareAchievement = () => console.log("Compartir mi logro");

  const Step = ({ emoji, label, isActive, isDone }) => (
    <div className="flex items-center font-body">
      <div
        className={`
          w-8 h-8 rounded-full flex items-center justify-center text-lg
          ${
            isDone
              ? "bg-primary-700 text-white"
              : isActive
              ? "bg-white border-2 border-primary-700 text-primary-700"
              : "bg-neutral-100 text-neutral-400"
          }
        `}
      >
        {emoji}
      </div>

      <span
        className={`
          ml-2 text-small font-medium 
          ${
            isDone
              ? "text-primary-700"
              : isActive
              ? "text-neutral-900"
              : "text-neutral-500"
          }
        `}
      >
        {label}
      </span>
    </div>
  );

  const Separator = ({ isDone }) => (
    <div
      className={`
        flex-grow h-0.5 mx-2 
        ${isDone ? "bg-primary-700" : "bg-neutral-300"}
      `}
    ></div>
  );

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Fondo */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="
          relative bg-white rounded-3xl p-8 w-full max-w-md mx-4 z-10 shadow-2xl
          text-center font-body
        "
      >
        {/* Icono principal */}
        <div
          className="
            w-20 h-20 bg-primary-700 rounded-full flex items-center justify-center
            mb-6 text-4xl text-white mx-auto
          "
        >
          ✔️
        </div>

        {/* Título */}
        <h1 className="text-h2 font-heading text-neutral-900 mb-2">
          ¡Reto enviado!
        </h1>

        <p className="text-body text-neutral-600 mb-8">
          Tu reto está pendiente de revisión. Te avisaremos cuando sea validado.
        </p>

        {/* Barra de progreso */}
        <div className="flex items-center justify-between w-full mb-10 px-2">
          <Step emoji="✔️" label="Enviado" isDone={true} />
          <Separator isDone={true} />
          <Step emoji="⏳" label="En revisión" isActive={true} />
          <Separator isDone={false} />
          <Step emoji="🏆" label="Validado" />
        </div>

        {/* Resumen */}
        <div
          className="
            w-full bg-primary-100 rounded-2xl p-6 flex justify-around items-center mb-8
          "
        >
          <div className="flex flex-col items-center text-primary-700 w-1/2 border-r border-primary-200">
            <span className="text-2xl mb-2">🏆</span>
            <p className="text-h2 font-heading">+1</p>
            <p className="text-small font-medium">Puntos pendientes</p>
          </div>

          <div className="flex flex-col items-center text-primary-700 w-1/2">
            <span className="text-2xl mb-2">✅</span>
            <p className="text-h2 font-heading">Nivel 1</p>
            <p className="text-small font-medium">Progreso actual</p>
          </div>
        </div>

        {/* Botones */}
        <div className="w-full flex flex-col sm:flex-row gap-3 mb-6">
          <button
            onClick={handleViewProfile}
            className="
              flex-1 py-3 px-4 border border-primary-700 text-primary-700
              font-medium rounded-xl hover:bg-primary-50 transition
            "
          >
            Ver mi perfil
          </button>

          <button
            onClick={handleGoToMap}
            className="
              flex-1 py-3 px-4 bg-primary-700 text-white font-medium rounded-xl
              hover:bg-primary-600 hover:opacity-90 transition shadow-md
            "
          >
            Volver al mapa
          </button>
        </div>

        <hr className="w-full border-neutral-300/60 mb-6" />

        {/* Compartir */}
        <button
          onClick={handleShareAchievement}
          className="
            text-small font-medium text-primary-700
            hover:text-primary-800 transition
          "
        >
          Compartir mi logro
        </button>

        {/* Cerrar */}
        <button
          onClick={onClose}
          className="
            absolute top-4 right-4 text-neutral-500 hover:text-neutral-900 
            text-2xl cursor-pointer
          "
        >
          &times;
        </button>
      </div>
    </div>
  );
}
