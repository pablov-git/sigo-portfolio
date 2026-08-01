export default function BadgeCard({ name, icon, blocked = false }) {
  return (
    <div
      className={`
        flex-shrink-0 w-40 h-32 p-3 rounded-xl shadow-sm border
        ${blocked ? "bg-neutral-100 border-2 border-secondary-300" : "bg-white border-2 border-secondary-300"}
        text-center flex flex-col items-center justify-center font-body
      `}
    >
      <div className="w-16 h-16 mb-2">
        <img
          src={icon}
          alt={`Insignia ${name}`}
          className="w-full h-full object-contain opacity-100"
        />
      </div>

      <p
        className={`text-small font-medium leading-tight 
          ${blocked ? "text-neutral-600" : "text-neutral-800"}
        `}
      >
        {name}
      </p>
    </div>
  );
}
