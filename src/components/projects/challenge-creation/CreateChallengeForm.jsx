import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ChallengeInformation from "./ChallengeInformation";
import ChallengeSpecifications from "./ChallengeSpecifications";
import ChallengeDate from "./ChallengeDate";
import ChallengeImage from "./ChallengeImage";
import ChallengeLocation from "./ChallengeLocation";
import ChallengeRequirements from "./ChallengeRequirements";
import ChallengeReward from "./ChallengeReward";
import ChallengeInstructions from "./ChallengeInstructions"; // ✅ NUEVO

import { useChallengeStore } from "../../../store/challengeStore";

export default function CreateChallengeForm() {
  const navigate = useNavigate();
  const { id: projectIdFromUrl } = useParams();

  const {
    form,
    createChallenge,
    reset,
    updateField,
    loading,
    error,
  } = useChallengeStore();

  // Fijar projectId si venimos de /proyecto/:id
  useEffect(() => {
    if (projectIdFromUrl && !form.projectId) {
      updateField("projectId", Number(projectIdFromUrl));
    }
  }, [projectIdFromUrl, form.projectId, updateField]);

  async function handleSubmit(e) {
    e.preventDefault();

    // VALIDACIONES BÁSICAS (mínimas)
    if (!form.name) return alert("El nombre es obligatorio");
    if (!form.description) return alert("La descripción es obligatoria");
    if (!form.pointsReward || form.pointsReward < 1)
      return alert("Los puntos deben ser mayor a 0");
    if (!form.startDate) return alert("La fecha de inicio es obligatoria");
    if (!form.projectId) return alert("Falta el proyecto");

    const res = await createChallenge();

    if (res.success) {
      reset();
      alert("Reto creado correctamente");
      navigate(`/proyecto/${form.projectId}`);
    } else {
      alert("Error creando el reto: " + res.error);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Crear reto
      </h1>

      {error && (
        <div className="mb-4 bg-red-50 text-red-700 border border-red-200 px-4 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="space-y-8">
        <ChallengeInformation />
        <ChallengeSpecifications />
        <ChallengeInstructions /> {/* ✅ AÑADIDO */}
        <ChallengeDate />
        <ChallengeImage />
        <ChallengeLocation />
        <ChallengeRequirements />
        <ChallengeReward />
      </div>

      <div className="flex justify-center gap-4 mt-10">
        <button
          type="button"
          className="w-36 py-2 border rounded-lg text-gray-700 hover:bg-gray-100"
          onClick={() => navigate(-1)}
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={loading}
          className="w-36 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:bg-green-400"
        >
          {loading ? "Creando..." : "Crear reto"}
        </button>
      </div>
    </form>
  );
}
