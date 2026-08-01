import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../../../store/authStore";
import { useParticipationStore } from "../../../../store/participationStore";
import ChallengeFilter from "../../../common/challenges/ChallengeFilter";
import MyChallengesList from "./MyChallengesList";
import ValidationAlert from "./ValidationAlert";
import MyChallengesHeader from "./MyChallengesHeader";
import ChallengeStatusTabs from "./ChallengeStatusTabs";
import StarIcon from "../../../../assets/icons/star.svg";
import AwardIcon from "../../../../assets/icons/award.svg";
import FlagIcon from "../../../../assets/icons/flag.svg";

const resolveStatus = (participation) => {
  if (participation.completionStatus === "IN_PROGRESS") return "activo";
  if (participation.validationStatus?.includes("REJECTED")) return "rechazado";
  if (
    participation.validationStatus?.includes("VALIDATED") ||
    participation.validationStatus?.includes("APPROVED")
  ) {
    return "completado";
  }
  if (participation.completionStatus === "COMPLETED") return "revision";
  return "pendiente";
};

export default function MyChallengesPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuthStore();
  const { myParticipations, fetchMine, loading } = useParticipationStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategories, setActiveCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("activo");

  useEffect(() => {
    if (currentUser) fetchMine();
  }, [currentUser, fetchMine]);

  const challenges = useMemo(
    () =>
      (myParticipations || []).map((participation) => {
        const challenge = participation.challenge || {};
        const categories = (challenge.categories || []).map(
          (category) => category.displayName || category.name,
        );

        return {
          id: challenge.id || participation.challengeId,
          title: challenge.title || challenge.name || participation.challengeName,
          type: categories[0] || "Social",
          categories,
          status: resolveStatus(participation),
          startDate: challenge.startDate || "—",
          endDate: challenge.endDate || "—",
          location: challenge.locationName || challenge.location || "—",
        };
      }),
    [myParticipations],
  );

  const filteredByCategory = useMemo(() => {
    if (activeCategories.length === 0) return challenges;
    return challenges.filter((challenge) =>
      activeCategories.every((category) =>
        challenge.categories.some(
          (current) => current.toLowerCase() === category.toLowerCase(),
        ),
      ),
    );
  }, [activeCategories, challenges]);

  const finalChallenges = useMemo(
    () =>
      filteredByCategory.filter(
        (challenge) =>
          challenge.status === activeTab &&
          challenge.title.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [activeTab, filteredByCategory, searchTerm],
  );

  if (!currentUser) {
    return (
      <div className="pt-32 text-center">
        <p className="mb-4 text-neutral-700">Inicia sesión para consultar tus retos.</p>
        <button
          onClick={() => navigate("/login")}
          className="rounded-lg bg-primary-700 px-5 py-2 text-white"
        >
          Acceder a la demo
        </button>
      </div>
    );
  }

  const validationMessages = challenges.filter((challenge) => challenge.status === "revision");
  const currentPoints = currentUser.points ?? currentUser.rankingPoints ?? 0;
  const nextLevelPoints = currentUser.nextLevelPoints ?? 1;

  const metrics = [
    {
      icon: <img src={StarIcon} className="w-6 h-6 icon-primary-green" alt="" />,
      value: challenges.filter((challenge) => challenge.status === "completado").length,
      label: "Retos completados",
    },
    {
      icon: <img src={FlagIcon} className="w-6 h-6 icon-primary-green" alt="" />,
      value: challenges.filter((challenge) => ["activo", "revision"].includes(challenge.status)).length,
      label: "Retos pendientes",
    },
    {
      icon: <img src={AwardIcon} className="w-6 h-6 icon-primary-green" alt="" />,
      value: currentPoints,
      label: "Puntos",
    },
    {
      icon: <img src={AwardIcon} className="w-6 h-6 icon-primary-green" alt="" />,
      value: currentUser.badges ?? 0,
      label: "Insignias",
    },
  ];

  return (
    <div className="pt-28 pb-20 px-4 max-w-7xl mx-auto space-y-8 font-body">
      <header className="space-y-2">
        <h1 className="text-h1 font-heading text-neutral-900">Mis retos</h1>
        <p className="text-body text-neutral-700">Sigue tu progreso y gestiona tus participaciones.</p>
      </header>

      <MyChallengesHeader
        user={currentUser}
        metrics={metrics}
        currentPoints={currentPoints}
        nextLevelPoints={nextLevelPoints}
      />

      {validationMessages.length > 0 && (
        <div className="space-y-3">
          {validationMessages.map((message) => (
            <ValidationAlert
              key={message.id}
              status="pending"
              text={`Tu reto “${message.title}” está en revisión.`}
            />
          ))}
        </div>
      )}

      <ChallengeFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeCategories={activeCategories}
        setActiveCategories={setActiveCategories}
        categories={["Todos", "Social", "Medioambiental", "Rural", "Animal", "Educacional"]}
      />

      <ChallengeStatusTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {loading ? (
        <p className="py-8 text-center text-neutral-500">Cargando retos...</p>
      ) : (
        <MyChallengesList challenges={finalChallenges} />
      )}
    </div>
  );
}
