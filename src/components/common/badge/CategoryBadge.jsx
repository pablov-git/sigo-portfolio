export const CategoryBadge = ({ category, className = "" }) => {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 ${className}`}>
      {category}
    </span>
  );
};