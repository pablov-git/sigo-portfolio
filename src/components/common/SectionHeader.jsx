export const SectionHeader = ({ title, linkText, linkHref, onLinkClick }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {linkText && (
        linkHref ? (
          <Link
            to={linkHref}
            className="text-green-700 hover:text-green-800 font-medium text-sm flex items-center gap-1"
          >
            {linkText} <span>→</span>
          </Link>
        ) : (
          <button
            onClick={onLinkClick}
            className="text-green-700 hover:text-green-800 font-medium text-sm flex items-center gap-1"
          >
            {linkText} <span>→</span>
          </button>
        )
      )}
    </div>
  );
};
