import { useNavigate } from "react-router-dom";

import CategoryTag from "../../../common/challenges/CategoryTag";
import StatusTag from "./StatusTag";

import LeafIcon from "../../../../assets/icons/tabler_leaf.svg";
import MountainIcon from "../../../../assets/icons/tabler_mountain.svg";
import PawIcon from "../../../../assets/icons/tabler_paw.svg";
import BuildingIcon from "../../../../assets/icons/tdesign_building.svg";
import EducationIcon from "../../../../assets/icons/tdesign_education.svg";
import PeopleIcon from "../../../../assets/icons/charm_people.svg";

import CalendarIcon from "../../../../assets/icons/calendar.svg";
import LocationIcon from "../../../../assets/icons/geo-pin.svg";

export default function MyChallengeCard({ challenge }) {
  const navigate = useNavigate();

  const categoryIcons = {
    Social: BuildingIcon,
    Medioambiental: LeafIcon,
    Rural: MountainIcon,
    Animal: PawIcon,
    Educacional: EducationIcon,
    Todos: PeopleIcon,
  };

  function renderButton() {
    switch (challenge.status) {
      case "activo":
        return (
          <button
            className="mt-4 rounded-lg bg-primary-700 text-white px-4 py-2 text-button hover:bg-primary-600"
            onClick={() =>
              navigate(`/retos/${challenge.id}`, { state: { challenge } })
            }
          >
            Subir evidencia
          </button>
        );

      case "rechazado":
        return (
          <button
            className="mt-4 rounded-lg bg-red-600 text-white px-4 py-2 text-button hover:bg-red-500"
            onClick={() =>
              navigate(`/retos/${challenge.id}`, { state: { challenge } })
            }
          >
            Ver detalles
          </button>
        );

      case "revision":
        return (
          <button
            disabled
            className="mt-4 rounded-lg bg-blue-200 text-blue-600 px-4 py-2 text-button cursor-not-allowed"
          >
            En revisión
          </button>
        );

      case "pendiente":
        return (
          <button
            disabled
            className="mt-4 rounded-lg bg-yellow-200 text-yellow-700 px-4 py-2 text-button cursor-not-allowed"
          >
            Pendiente
          </button>
        );

      case "completado":
        return (
          <button
            className="mt-4 rounded-lg bg-green-700 text-white px-4 py-2 text-button hover:bg-green-600"
            onClick={() =>
              navigate(`/retos/${challenge.id}`, { state: { challenge } })
            }
          >
            Ver envío
          </button>
        );

      default:
        return null;
    }
  }

  return (
    <div className="rounded-xl shadow-lg bg-neutral-50 border border-neutral-300 p-5 font-body flex flex-col">

      <div className="flex justify-between mb-3">
        <CategoryTag
          name={challenge.type}
          icon={<img src={categoryIcons[challenge.type]} className="w-4 h-4" />}
          active={true}
        />

        <StatusTag status={challenge.status} />
      </div>

      <h2 className="text-h3 font-heading text-neutral-900 mb-3">
        {challenge.title}
      </h2>

      <div className="space-y-2 text-small text-neutral-700">

        <div className="flex items-center">
          <img src={CalendarIcon} className="w-4 h-4 mr-2 opacity-80" />
          <span>Inicio: {challenge.startDate}</span>
        </div>

        <div className="flex items-center">
          <img src={CalendarIcon} className="w-4 h-4 mr-2 opacity-80" />
          <span>Fin: {challenge.endDate}</span>
        </div>

        <div className="flex items-center">
          <img src={LocationIcon} className="w-4 h-4 mr-2 opacity-80" />
          <span>{challenge.location}</span>
        </div>
      </div>

      {renderButton()}
    </div>
  );
}
