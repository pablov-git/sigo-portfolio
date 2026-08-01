import { useRef, useState } from "react";
import useAccessibleDialog from "../../hooks/useAccessibleDialog";
import useAuthStore from "../../store/authStore";
import { apiClient } from "../../services/apiClient";

export default function UserHeaderEdit({ user, onClose, triggerButtonRef }) {
  const { currentUser, token, setUser } = useAuthStore();

  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [city, setCity] = useState(user.city || "");

  const [postalCode, setPostalCode] = useState(
    user.postalCode !== null && user.postalCode !== undefined
      ? String(user.postalCode)
      : ""
  );

  // Estado para la imagen
  const [newAvatar, setNewAvatar] = useState(null);
  const [preview, setPreview] = useState(user.userImgUrl || null);
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const initialFocusRef = useRef(null);

  const dialogRef = useAccessibleDialog(
    true,
    onClose,
    initialFocusRef,
    triggerButtonRef
  );

  function handleSelectImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setNewAvatar(file);
    setPreview(URL.createObjectURL(file));
  }

  async function uploadAvatarIfNeeded() {
    if (!newAvatar) return null;

    const formData = new FormData();
    formData.append("image", newAvatar);

    const updatedUser = await apiClient(`/users/${currentUser.id}/image`, {
      method: "PATCH",
      body: formData,
      isFormData: true,
    });

    return updatedUser;
  }

  async function updateUserTextData() {
    const formData = new FormData();

    formData.append("firstName", firstName);
    formData.append("lastName", lastName);

    if (city.trim() !== "") {
      formData.append("city", city.trim());
    }

    if (postalCode !== "" && !isNaN(Number(postalCode))) {
      formData.append("postalCode", Number(postalCode));
    }

    const updatedUser = await apiClient(`/users/${currentUser.id}`, {
      method: "PUT",
      body: formData,
      isFormData: true,
    });

    return updatedUser;
  }

  async function handleSave() {
    setErrorMsg("");
    setLoading(true);

    try {
      let updatedUser = await updateUserTextData();

      // Si el usuario seleccionó un nuevo avatar
      if (newAvatar) {
        updatedUser = await uploadAvatarIfNeeded();
      }

      const finalUser = {
        ...updatedUser,
        name: `${updatedUser.firstName} ${updatedUser.lastName}`,
      };

      setUser(finalUser, token);

      setLoading(false);
      onClose();
    } catch (err) {
      console.error("❌ Error actualizando usuario:", err);
      setErrorMsg(err.message || "Error al guardar los cambios.");
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 flex justify-center items-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editProfileTitle"
      aria-describedby="editProfileDesc"
    >
      <div
        ref={dialogRef}
        className="bg-white w-full max-w-lg rounded-lg p-6 space-y-4 shadow-xl"
      >
        <h2 id="editProfileTitle" className="text-h2 text-neutral-900">
          Editar perfil
        </h2>

        <p id="editProfileDesc" className="sr-only">
          Edita tu información personal.
        </p>

        {errorMsg && (
          <p className="text-red-600 text-sm" role="alert">
            {errorMsg}
          </p>
        )}

        {/* Foto de perfil */}
        <div className="flex flex-col items-center mb-4">
          <img
            src={preview}
            alt="Avatar actual"
            className="w-24 h-24 rounded-full object-cover border-2 border-primary-700 mb-3"
          />
          <button
            className="px-3 py-1 rounded bg-primary-700 text-white hover:bg-primary-600 text-sm cursor-pointer"
            onClick={() => fileInputRef.current.click()}
          >
            Cambiar foto
          </button>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleSelectImage}
          />
        </div>

        {/* Nombre */}
        <div>
          <label className="block text-small text-primary-700 mb-1">Nombre</label>
          <input
            ref={initialFocusRef}
            className="w-full border border-neutral-300 rounded p-2"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        {/* Apellidos */}
        <div>
          <label className="block text-small text-primary-700 mb-1">
            Apellidos
          </label>
          <input
            className="w-full border border-neutral-300 rounded p-2"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        {/* Ciudad */}
        <div>
          <label className="block text-small text-primary-700 mb-1">Ciudad</label>
          <input
            className="w-full border border-neutral-300 rounded p-2"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        {/* Código Postal */}
        <div>
          <label className="block text-small text-primary-700 mb-1">
            Código Postal
          </label>
          <input
            className="w-full border border-neutral-300 rounded p-2"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
          />
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded border border-neutral-300 hover:bg-neutral-100 cursor-pointer"
            disabled={loading}
          >
            Cancelar
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 rounded bg-primary-700 text-white hover:bg-primary-600 cursor-pointer"
            disabled={loading}
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
}
