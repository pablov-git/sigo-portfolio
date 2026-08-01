import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";

import UserHeader from "./UserHeader";
import UserHeaderEdit from "./UserHeaderEdit";
import UserLevels from "./UserLevels";
import BadgeList from "./BadgeList";
import CompletedChallengesList from "./CompletedChallengesList";

import FlagIcon from "../../assets/icons/flag.svg";
import StarIcon from "../../assets/icons/star.svg";
import AwardIcon from "../../assets/icons/award.svg";

import useUserParticipations from "../../hooks/useUserParticipations";

export default function UserProfile() {
  const navigate = useNavigate();
  const { currentUser } = useAuthStore();

  const [showEditModal, setShowEditModal] = useState(false);
  const [triggerBtnRef, setTriggerBtnRef] = useState(null);

  const { completed, pendingValidation } = useUserParticipations();

  useEffect(() => {
    if (!currentUser) navigate("/");
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const currentPoints = currentUser.rankingPoints ?? 0;
  const nextLevelPoints = currentUser.nextLevelPoints ?? 1;

  const metrics = [
    { icon: <img src={FlagIcon} className="w-6 h-6" />, value: completed.length, label: "Retos" },
    { icon: <img src={StarIcon} className="w-6 h-6" />, value: currentPoints, label: "Puntos" },
    { icon: <img src={AwardIcon} className="w-6 h-6" />, value: currentUser.badges ?? 0, label: "Insignias" },
  ];

  return (
    <section className="pt-24 pb-10 px-4 flex justify-center bg-white">
      <div className="w-[70%] space-y-6 font-body">

        <h1 className="text-h1 text-neutral-900 mb-2">
          ¡Hola, {currentUser.name}!
        </h1>

        <p className="text-body text-neutral-700 mb-6">
          Revisa tu progreso y logros alcanzados
        </p>

        <UserHeader
          name={currentUser.name}
          avatar={currentUser.userImgUrl}
          email={currentUser.email}
          about={currentUser.about}
          onEdit={(ref) => {
            setTriggerBtnRef(ref);
            setShowEditModal(true);
          }}
        />

        {showEditModal && (
          <UserHeaderEdit
            user={currentUser}
            onClose={() => setShowEditModal(false)}
            triggerButtonRef={triggerBtnRef}
          />
        )}

        <UserLevels
          level={currentUser.level}
          currentPoints={currentPoints}
          nextLevelPoints={nextLevelPoints}
          metrics={metrics}
        />

        <BadgeList />

        <CompletedChallengesList
          completed={completed}
          pendingValidation={pendingValidation}
        />
      </div>
    </section>
  );
}
