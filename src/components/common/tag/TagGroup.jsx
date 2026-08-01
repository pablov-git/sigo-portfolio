import Tag from "./Tag";
import { CATEGORY_ICONS } from "../../../config/categoryIcons";

const TagGroup = ({
  categories = [],
  selectedCategories = [],
  variant = "filled",
  onTagClick,
  className = "",
  layout = "horizontal",
  showAllOption = false,
}) => {
  if (!categories || categories.length === 0) return null;

  const containerClass =
    layout === "vertical"
      ? "flex flex-col gap-3"
      : "flex flex-wrap items-center gap-2";

  return (
    <div className={`${containerClass} ${className}`}>
      {layout === "horizontal" && showAllOption && (
        <button
          onClick={() => onTagClick?.(null)}
          className={`px-5 py-2.5 rounded-full font-medium transition-all cursor-pointer ${
            selectedCategories.length === 0
              ? "bg-[#2d5f4f] text-white"
              : "bg-white text-gray-700 border border-primary-500 hover:border-gray-400"
          }`}
        >
          Todos
        </button>
      )}

      {categories.map((category) => {
        const isSelected = selectedCategories.includes(category.name);

        return (
          <Tag
            key={category.id}
            category={{
              ...category,
              label: category.displayName, 
              icon: CATEGORY_ICONS[category.name] || null,
            }}
            variant={variant}
            size={layout === "vertical" ? "lg" : "md"}
            selected={isSelected}
            fullWidth={layout === "vertical"}
            onClick={() => onTagClick?.(category.name)}
          />
        );
      })}
    </div>
  );
};

export default TagGroup;
