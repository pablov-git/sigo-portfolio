export default function MetricCard({ icon, value, label }) {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow border border-neutral-100 min-h-[200px] font-body mr-4 ml-4">
      
      <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mb-3 text-2xl">
        {icon}
      </div>

      <p className="text-h1 text-neutral-900 mt-1 font-heading">
        {value}
      </p>

      <p className="text-body text-neutral-900 mt-1 text-center">
        {label}
      </p>
    </div>
  );
}
