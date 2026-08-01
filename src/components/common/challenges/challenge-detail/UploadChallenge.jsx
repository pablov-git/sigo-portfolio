import React, { useState } from "react";

const CameraIcon = () => (
  <div className="w-8 h-8 mx-auto mb-2 text-neutral-400 flex items-center justify-center text-2xl">
    📷
  </div>
);

export default function UploadChallenge({ onClose, onSubmit }) {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const PhotoSlot = ({ number }) => (
    <div
      className="
        flex flex-col items-center justify-center h-40 
        border-2 border-dashed border-neutral-300 
        rounded-2xl cursor-pointer transition-all duration-200 group
        hover:border-primary-700 hover:bg-primary-50
      "
      onClick={() => alert(`Subir Foto ${number}`)}
    >
      <CameraIcon />
      <span
        className="
          text-body font-medium text-neutral-600 
          group-hover:text-primary-700
        "
      >
        Foto {number}
      </span>
    </div>
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isConfirmed) onSubmit();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">

      {/* Fondo difuminado */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="
          relative bg-white rounded-3xl p-8 w-full max-w-3xl mx-4 z-10 
          shadow-2xl font-body
        "
      >
        <h2 className="text-h2 font-heading text-neutral-900 mb-2">Subir reto</h2>

        <p className="text-body text-neutral-600 mb-8">
          Comparte tu participación y demuestra que lo lograste
        </p>

        {/* FORM */}
        <form className="space-y-8" onSubmit={handleSubmit}>

          {/* Select + ubicación */}
          <div className="space-y-6">

            <select
              className="
                w-full px-5 py-4 border border-neutral-300 rounded-2xl 
                focus:outline-none focus:ring-2 focus:ring-primary-300
                text-neutral-900 text-body bg-white
              "
              defaultValue=""
            >
              <option value="" disabled>
                Selecciona el reto
              </option>
              <option value="reto1">Reto 1</option>
              <option value="reto2">Reto 2</option>
              <option value="reto3">Reto 3</option>
            </select>

            <input
              type="text"
              placeholder="Ubicación del reto"
              className="
                w-full px-5 py-4 border border-neutral-300 rounded-2xl 
                focus:outline-none focus:ring-2 focus:ring-primary-300
                text-neutral-900 text-body
              "
            />
          </div>

          {/* Fotos */}
          <div>
            <h3 className="text-h3 font-heading text-neutral-900 mb-3">
              Fotos evidencia
            </h3>

            <div className="grid grid-cols-3 gap-6">
              <PhotoSlot number={1} />
              <PhotoSlot number={2} />
              <PhotoSlot number={3} />
            </div>
          </div>

          {/* Confirmación */}
          <div
            className="
              flex items-start gap-4 bg-neutral-50 p-5 rounded-2xl
              border border-neutral-200
            "
          >
            <input
              id="confirm-checkbox"
              type="checkbox"
              checked={isConfirmed}
              onChange={(e) => setIsConfirmed(e.target.checked)}
              className="
                mt-1 w-5 h-5 text-primary-700 
                focus:ring-primary-300 rounded
              "
            />

            <label
              htmlFor="confirm-checkbox"
              className="text-small text-neutral-700 leading-relaxed cursor-pointer"
            >
              Confirmo que he completado el reto de forma honesta.
            </label>
          </div>

          {/* BOTÓN FINAL */}
          <button
            type="submit"
            disabled={!isConfirmed}
            className={`
              w-full py-5 rounded-2xl font-medium text-button transition-all duration-300 shadow-lg
              ${
                isConfirmed
                  ? "bg-primary-700 text-white hover:bg-primary-600 hover:opacity-90 transform hover:scale-[1.02]"
                  : "bg-neutral-300 text-neutral-500 cursor-not-allowed"
              }
            `}
          >
            {isConfirmed ? "Validar reto" : "Debes confirmar para continuar"}
          </button>
        </form>

        {/* Botón cerrar */}
        <button
          className="
            absolute top-4 right-4 text-neutral-500 hover:text-neutral-900 
            text-2xl cursor-pointer
          "
          onClick={onClose}
        >
          &times;
        </button>
      </div>
    </div>
  );
}
