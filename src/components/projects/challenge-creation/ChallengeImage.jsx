import { useState, useEffect } from "react";
import { useChallengeStore } from "../../../store/challengeStore";

export default function ChallengeImage() {
  const image = useChallengeStore((s) => s.form.image);
  const updateField = useChallengeStore((s) => s.updateField);

  const [preview, setPreview] = useState(null);

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      updateField("image", file);
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  }

  // Si existe image del store y todavía no generamos preview
  useEffect(() => {
    if (image && !preview && typeof image !== "string") {
      const url = URL.createObjectURL(image);
      setPreview(url);

      return () => URL.revokeObjectURL(url);
    }
  }, [image, preview]);

  return (
    <div className="bg-white p-6 shadow rounded-xl border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Imagen del reto</h2>

      <label className="border rounded-xl flex flex-col items-center justify-center py-10 cursor-pointer hover:bg-gray-50">
        <input
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleImageChange}
        />

        {preview ? (
          <>
            <img
              src={preview}
              alt="Previsualización"
              className="w-32 h-32 object-cover rounded-lg mb-2"
            />
            <p className="text-gray-600 text-sm">Cambiar imagen</p>
          </>
        ) : (
          <>
            <div className="text-gray-400 text-3xl mb-2">📷</div>
            <p className="text-gray-600 text-sm">
              Haz clic para cargar una imagen
            </p>
            <p className="text-gray-400 text-xs mt-1">PNG, JPEG</p>
          </>
        )}
      </label>
    </div>
  );
}

