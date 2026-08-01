export const ProgressBar = ({ label, date, percentage, icon }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
            {icon || <span className="text-xs">🚩</span>}
          </div>
          <span className="font-medium text-gray-900">{label}</span>
        </div>
        <span className="text-green-700 font-semibold">{percentage}%</span>
      </div>
      <div className="text-xs text-gray-500 mb-2">{date}</div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-green-700 h-2 rounded-full transition-all"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};