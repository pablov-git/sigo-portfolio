import { useEffect, useState } from "react";
import { useLocation, useParams, Link, useNavigate } from "react-router-dom";

import Banner from "./Banner";
import ChallengeInfoCard from "./ChallengeInfoCard";
import ChallengeLocationCard from "./ChallengeLocationCard";
import ChallengeInstructions from "./ChallengeInstructions";
import ChallengeEvidenceSection from "./ChallengeEvidenceSection";
import ChallengeRewardSection from "./ChallengeRewardSection";
import ChallengeOrganizationCard from "./ChallengeOrganizationCard";

import TagGroup from "../../tag/TagGroup";
import Map from "../Map";

import ValidationAlert from "../my-challenges/ValidationAlert";
import ChallengeAccepted from "./ChallengeAccepted";

import { useParticipationStore } from "../../../../store/participationStore";
import useAuthStore from "../../../../store/authStore";
import useChallengeStore from "../../../../store/challengeStore";

export default function ChallengeDetail({ retos = [] }) {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [showAccepted, setShowAccepted] = useState(false);

  const { start, complete, myParticipations, fetchMine } = useParticipationStore();
  const { currentUser } = useAuthStore();
  const { currentChallenge, fetchChallengeById } = useChallengeStore();

  const dniVerified = currentUser?.dniVerified;

  useEffect(() => {
    if (id) fetchChallengeById(id);
    if (currentUser) fetchMine();
  }, [id, currentUser, fetchChallengeById, fetchMine]);

  // El estado de navegación evita el parpadeo; el store permite abrir la URL directamente.
  let challenge = state?.challenge ?? currentChallenge ?? null;

  if (!challenge && retos && id) {
    const numericId = Number(id);
    challenge = retos.find((r) => r.id === numericId) ?? null;
  }

  if (!challenge) {
    return (
      <div className="w-full px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/retos"
            className="inline-flex items-center gap-2 mt-6 font-medium text-primary-700 hover:text-primary-800 cursor-pointer"
          >
            <span className="text-xl">←</span>
            <span>Volver a retos</span>
          </Link>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center mt-6">
            <h2 className="text-h3 font-heading text-neutral-900">
              Reto no encontrado
            </h2>
          </div>
        </div>
      </div>
    );
  }

  // Obtener participación del usuario
  const participation = myParticipations?.find(
    (p) => p.challengeId === challenge.id
  );

  const status = participation?.completionStatus;
  const validation = participation?.validationStatus;

  // Unirse
  const handleJoin = async () => {
    try {
      if (!currentUser) {
        navigate("/login");
        return;
      }
      await start(challenge.id);
      await fetchMine();
      setShowAccepted(true);
    } catch (error) {
      console.error("Error al iniciar participación:", error);
    }
  };


  const handleComplete = async () => {
    if (!participation) return;
    try {
      await complete(participation.id, {
        evidenceDescription: "Evidencia simulada desde la demo de portfolio",
      });
      await fetchMine();
    } catch (error) {
      console.error("Error al completar la participación:", error);
    }
  };

  // ----------------------------------
  // BOTÓN PRINCIPAL
  // ----------------------------------

  let buttonLabel = "Unirme al reto";
  let buttonDisabled = false;
  let buttonAction = handleJoin;

  if (!currentUser) {
    buttonLabel = "Inicia sesión para participar";
    buttonAction = () => navigate("/login");
  } else if (!dniVerified) {
    buttonLabel = "Verifica tu DNI para participar";
    buttonDisabled = true;
    buttonAction = undefined;
  }

  if (participation) {
    if (status === "IN_PROGRESS") {
      buttonLabel = "Enviar evidencia (demo)";
      buttonAction = handleComplete;
    }

    if (status === "COMPLETED" && validation?.includes("PENDING")) {
      buttonLabel = "Evidencia enviada";
      buttonDisabled = true;
      buttonAction = undefined;
    }

    if (
      status === "COMPLETED" &&
      (validation?.includes("VALIDATED") || validation?.includes("APPROVED"))
    ) {
      buttonLabel = "Reto completado";
      buttonDisabled = true;
      buttonAction = undefined;
    }

    if (status === "COMPLETED" && validation?.includes("REJECTED")) {
      buttonLabel = "Reenviar evidencia (demo)";
      buttonAction = handleComplete;
    }
  }

  return (
    <div className="w-full bg-white min-h-screen">
      <div className="max-w-7xl mx-auto w-full px-6 pb-20">
        
        {/* VOLVER */}
        <Link
          to="/retos"
          className="inline-flex items-center gap-2 mt-6 font-medium text-primary-700 hover:text-primary-800 cursor-pointer"
        >
          <span className="text-xl">←</span>
          <span>Volver a retos</span>
        </Link>

        {/* BANNER */}
        <div className="mt-4 mb-4 rounded-2xl overflow-hidden">
          <Banner />
        </div>

        {/* ALERTAS */}
        <div className="mt-8 mb-8">
          {!dniVerified && <ValidationAlert status="missingDNI" />}
          {validation?.includes("PENDING") && <ValidationAlert status="pending" />}
          {validation?.includes("REJECTED") && <ValidationAlert status="rejected" />}
          {(validation?.includes("VALIDATED") || validation?.includes("APPROVED")) && <ValidationAlert status="confirmed" />}
        </div>

        {/* TITULAR */}
        <h1 className="text-h1 font-heading font-medium text-neutral-900">
          {challenge.title || challenge.name}
        </h1>

        <p className="text-h3 text-neutral-700 mt-4 leading-relaxed">
          {challenge.description}
        </p>

        {/* TAGS */}
        {challenge.categories && challenge.categories.length > 0 && (
          <div className="mt-5">
            <TagGroup
              categories={challenge.categories.map((cat) => ({
                id: cat.id,
                name: cat.name,
                displayName: cat.displayName || cat.name,
              }))}
              selectedCategories={challenge.categories.map((cat) => cat.name)}
              size="sm"
              showAllOption={false}
            />
          </div>
        )}


        {/* INFO + MAPA */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-neutral-50/60 border border-neutral-100 rounded-2xl shadow-lg p-6 text-neutral-900">
            <ChallengeInfoCard challenge={challenge} />
          </div>

          <div className="bg-neutral-50/60 border border-neutral-100 rounded-2xl shadow-lg p-6 text-neutral-900">
            <ChallengeLocationCard challenge={challenge}>
              <div className="mt-3 h-40 rounded-xl overflow-hidden border border-neutral-300 shadow-sm bg-white">
                <Map challenges={[challenge]} disableUserLocation />
              </div>
            </ChallengeLocationCard>
          </div>
        </div>

        {/* INSTRUCCIONES */}
        <div className="mt-6 bg-neutral-50/60 border border-neutral-100 rounded-2xl shadow-lg p-6 text-neutral-900">
          <ChallengeInstructions challenge={challenge} />
        </div>

        {/* EVIDENCIAS */}
        <div className="mt-6 bg-neutral-50/60 border border-neutral-100 rounded-2xl shadow-lg p-6 text-neutral-900">
          <ChallengeEvidenceSection challenge={challenge} />
        </div>

        {/* RECOMPENSA */}
        <div className="mt-6 bg-neutral-50/60 border border-neutral-100 rounded-2xl shadow-lg p-6 text-neutral-900">
          <ChallengeRewardSection challenge={challenge} />
        </div>

        {/* ORGANIZADOR */}
        <div className="mt-6 bg-neutral-50/60 border border-neutral-100 rounded-2xl shadow-lg p-6 text-neutral-900">
          <ChallengeOrganizationCard
            organization={{
              name: challenge.organizationName,
              project: challenge.projectName,
              avatar: challenge.organizationAvatar,
            }}
          />
        </div>

        {/* BOTONES */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">

          <button
            type="button"
            className="
              w-full sm:w-80 border border-neutral-300 rounded-xl
              px-10 py-3 text-neutral-800 bg-white
              hover:bg-neutral-100 transition cursor-pointer
            "
            onClick={undefined}
          >
            Compartir reto
          </button>

          <button
            type="button"
            disabled={buttonDisabled}
            className={`
              w-full sm:w-80 rounded-xl px-10 py-3 transition cursor-pointer
              ${
                buttonDisabled
                  ? "bg-neutral-300 text-neutral-600 cursor-not-allowed"
                  : "bg-primary-700 text-white hover:bg-primary-600"
              }
            `}
            onClick={buttonAction}
          >
            {buttonLabel}
          </button>
        </div>
      </div>

      {/* MODAL */}
      {showAccepted && (
        <ChallengeAccepted
          challenge={challenge}
          onClose={() => setShowAccepted(false)}
        />
      )}
    </div>
  );
}
