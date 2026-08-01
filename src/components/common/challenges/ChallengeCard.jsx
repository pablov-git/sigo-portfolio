import { useNavigate } from "react-router-dom";
import TagGroup from "../../common/tag/TagGroup";
import { CATEGORY_ICONS } from "../../../config/categoryIcons";
import CalendarIcon from "../../../assets/icons/calendar.svg";
import LocationIcon from "../../../assets/icons/geo-pin.svg";

export default function ChallengeCard({ challenge }) {
  const navigate = useNavigate();
  const imageUrl = challenge.image || challenge.challengeImageUrl || null;

  return (
    <div
      className="
        rounded-xl shadow-lg overflow-hidden transition hover:shadow-xl
        flex flex-col h-full bg-neutral-50 font-body
        border border-neutral-300/60
      "
    >
      {/* Imagen */}
      <div className="h-56 border-b-4 border-primary-200 bg-neutral-200">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={challenge.name || challenge.title}
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>

      {/* Contenido */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Categorías */}
        {challenge.categories && challenge.categories.length > 0 && (
          <TagGroup
            categories={challenge.categories.map(cat => ({
              id: cat.id,
              name: cat.name,
              displayName: cat.displayName,
              icon: CATEGORY_ICONS[cat.name] || null,
            }))}
            selectedCategories={challenge.categories.map(cat => cat.displayName)}
            size="sm"
            className="mb-2"
          />
        )}

        {/* Título */}
        <h2 className="mt-3 mb-2 text-h3 font-heading text-neutral-900">
          {challenge.name}
        </h2>

        {/* Descripción */}
        <p className="text-body text-neutral-700 mb-4 flex-grow">
          {challenge.description}
        </p>

        {/* Info */}
        <div className="space-y-2 text-small text-neutral-700">
          <div className="flex items-center">
            <img src={CalendarIcon} className="w-4 h-4 mr-2 opacity-80" />
            <span>
              <span className="font-medium">Fecha inicio:</span>{" "}
              {challenge.startDate}
            </span>
          </div>
          <div className="flex items-center">
            <img src={CalendarIcon} className="w-4 h-4 mr-2 opacity-80" />
            <span>
              <span className="font-medium">Fecha fin:</span>{" "}
              {challenge.endDate}
            </span>
          </div>
          <div className="flex items-center">
            <img
              src={LocationIcon}
              className="w-4 h-4 mr-2 opacity-90 icon-primary-green"
            />
            <span>
              <span className="font-medium">Ubicación:</span>{" "}
              {challenge.locationName}
            </span>
          </div>
        </div>

        <button
          className="
            mt-6 rounded-lg cursor-pointer transition
            bg-primary-700 text-white
            px-4 py-2 text-button
            hover:bg-primary-600 hover:opacity-85
          "
          onClick={() =>
            navigate(`/retos/${challenge.id}`, { state: { challenge } })
          }
        >
          Unirme al reto
        </button>
      </div>
    </div>
  );
}