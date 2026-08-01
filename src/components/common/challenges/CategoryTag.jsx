export default function CategoryTag({ name, icon, active = false, className = "" }) {
  return (
    <button
      className={`
        inline-flex items-center gap-2 px-3 py-1 rounded-full border transition cursor-pointer
        text-small font-body

        ${active
          ? "border-primary-700 text-primary-700 bg-primary-100"
          : "border-neutral-300 text-neutral-700 bg-white hover:bg-neutral-100"
        }

        ${className}
      `}
    >
      {icon}
      <span>{name}</span>
    </button>
  );
}
