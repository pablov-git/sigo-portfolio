export const EmptyState = ({ message, icon }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {icon && <div className="w-12 h-12 mb-4 text-gray-400 flex items-center justify-center text-4xl">{icon}</div>}
      <p className="text-gray-600">{message}</p>
    </div>
  );
};