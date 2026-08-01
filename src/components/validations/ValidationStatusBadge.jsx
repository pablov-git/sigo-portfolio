export const ValidationStatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case "PENDING":
      case "PENDING_ONG_VALIDATION":
      case "PENDING_ADMIN_VALIDATION":
        return { color: "bg-yellow-100 text-yellow-800", label: "Pendiente" };
      case "APPROVED":
      case "VALIDATED":
      case "VALIDATED_BY_ONG":
      case "VALIDATED_BY_ADMIN":
        return { color: "bg-green-100 text-green-800", label: "Aprobada" };
      case "REJECTED":
      case "REJECTED_BY_ONG":
      case "REJECTED_BY_ADMIN":
        return { color: "bg-red-100 text-red-800", label: "Rechazada" };
      default:
        return { color: "bg-gray-100 text-gray-800", label: status };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  );
};
