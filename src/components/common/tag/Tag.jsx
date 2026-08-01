const Tag = ({
  category,
  selected = false,
  variant = "filled",
  size = "md",
  onClick,
  fullWidth = false,
  className = "",
}) => {
  const baseStyles =
    "flex items-center gap-3 cursor-pointer transition-all select-none";

  const sizeStyles = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3 text-base",
  }[size];

  // Vertical styles
  const verticalStyles = fullWidth
    ? selected
      ? "bg-primary-500 text-white rounded-xl shadow-sm"
      : "bg-white text-gray-800 border-2 border-primary-500 rounded-xl hover:border-primary-900 hover:shadow-sm"
    : "";

  const horizontalStyles = !fullWidth
    ? selected
      ? "bg-[#2d5f4f] text-white border-2 border-[#2d5f4f] rounded-full"
      : "bg-white text-gray-700 border border-gray-300 rounded-full hover:border-gray-400"
    : "";

  const widthStyles = fullWidth ? "w-full justify-start" : "w-auto";

  return (
    <div
      role="button"
      tabIndex={0}
      className={`${baseStyles} ${sizeStyles} ${verticalStyles} ${horizontalStyles} ${widthStyles} ${className}`}
      onClick={() => onClick?.(category.name)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.(category.name);
        }
      }}
    >
      {category.icon && (
        <div
          className={`flex items-center justify-center
            ${
              fullWidth
                ? selected
                  ? "w-12 h-12 bg-white rounded-full"      // ✔ seleccionado
                  : "w-12 h-12 bg-primary-100 rounded-full" // ✔ no seleccionado
                : "w-6 h-6"
            }
          `}
        >
          <img
            src={category.icon}
            alt=""
            className={fullWidth ? "w-8 h-8 filter-primary" : "w-4 h-4"}
          />
        </div>
      )}

      <span className="font-medium">{category.label}</span>
    </div>
  );
};

export default Tag;

