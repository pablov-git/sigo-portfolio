import CalendarIcon from "../../../../assets/icons/calendar.svg";

export default function ChallengeInfoCard({ challenge }) {
  if (!challenge) return null;

  return (
    <div className="font-body">
      <h2 className="text-h2 font-heading text-neutral-900 mb-6">
        Información del reto
      </h2>

      <div className="flex flex-col gap-5">

        {/* Fecha inicio */}
        <div className="flex items-start gap-4 mt-4">
          <img
            src={CalendarIcon}
            className="w-6 h-6 opacity-90"
            alt="Fecha inicio"
          />
          <div>
            <p className="text-body font-medium text-primary-700">
              Fecha inicio
            </p>
            <p className="text-h3 text-neutral-700 mt-2">
              {challenge.startDate || "—"}
            </p>
          </div>
        </div>

        {/* Fecha fin */}
        <div className="flex items-start gap-4 mt-4">
          <img
            src={CalendarIcon}
            className="w-6 h-6 opacity-90"
            alt="Fecha fin"
          />
          <div>
            <p className="text-body font-medium text-primary-700">
              Fecha fin
            </p>
            <p className="text-h3 text-neutral-700 mt-2">
              {challenge.endDate || "—"}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
