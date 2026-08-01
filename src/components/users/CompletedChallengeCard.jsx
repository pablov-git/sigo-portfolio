import AwardIcon from "../../assets/icons/award.svg";

export default function CompletedChallengeCard({ title, date, pending }) {
  return (
    <div className="flex items-center justify-between w-full p-5 mx-1 bg-white rounded-xl shadow border border-primary-200 font-body">

      <div className="flex items-center gap-3">
        <span className="w-12 h-12 flex items-center justify-center rounded-full bg-primary-100">
          <img src={AwardIcon} className="w-6 h-6 icon-primary-green" />
        </span>

        <div>
          <p className="text-body text-neutral-900 font-semibold">{title}</p>
          <p className="text-small text-neutral-600">{date}</p>

          {pending && (
            <p className="text-small text-yellow-600 font-semibold mt-1">
              Pendiente de validación
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
