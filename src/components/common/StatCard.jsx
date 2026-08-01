export const StatCard = ({ icon, label, value }) => {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center justify-between">
      
      {/* Contenido izquierdo */}
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>

      {/* Icono en círculo verde grande */}
      <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center">
        {icon}
      </div>

    </div>
  );
};
