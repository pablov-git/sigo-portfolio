export default function StatusTag({ status }) {
  const map = {
    activo: "bg-primary-100 text-primary-700 border-primary-300",
    pendiente: "bg-yellow-100 text-yellow-700 border-yellow-300",
    rechazado: "bg-red-100 text-red-700 border-red-300",
    revision: "bg-blue-100 text-blue-700 border-blue-300",
    completado: "bg-green-100 text-green-700 border-green-300",
  };

  const label = {
    activo: "Activo",
    pendiente: "Pendiente",
    rechazado: "Rechazado",
    revision: "En revisión",
    completado: "Completado",
  };

  return (
    <span
      className={`
        inline-flex items-center px-3 py-1 rounded-full
        border text-small font-body
        ${map[status] || map.activo}
      `}
    >
      {label[status] || status}
    </span>
  );
}
