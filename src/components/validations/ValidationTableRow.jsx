// ValidationTableRow.jsx
import { ValidationStatusBadge } from "./ValidationStatusBadge";

export const ValidationTableRow = ({ validation, onApprove, onReject, onView, icons = {} }) => {
  const isPending = validation.validationStatus?.includes("PENDING");

  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="font-medium">{validation.userFirstName} {validation.userLastName}</div>
        <div className="text-xs text-gray-500">{validation.userEmail}</div>
      </td>

      <td className="px-6 py-4">
        <div>{validation.challengeName}</div>
        <div className="text-xs text-gray-500 line-clamp-1">{validation.challengeDescription}</div>
      </td>

      <td className="px-6 py-4">
        {validation.completionDate
          ? new Date(validation.completionDate).toLocaleDateString("es-ES")
          : "-"}
      </td>

      <td className="px-6 py-4">
        <ValidationStatusBadge status={validation.validationStatus} />
      </td>

      <td className="px-6 py-4">
        {validation.challengePoints} pts
      </td>

      <td className="px-6 py-4 flex gap-2">
        {isPending && (
          <>
            <button onClick={() => onApprove(validation)} className="px-3 py-1 text-xs bg-green-600 text-white rounded">
              Aprobar
            </button>
            <button onClick={() => onReject(validation)} className="px-3 py-1 text-xs bg-red-600 text-white rounded">
              Rechazar
            </button>
          </>
        )}

        <button onClick={() => onView(validation)} className="p-2 hover:bg-gray-200 rounded">
          {icons.eye || "👁️"}
        </button>
      </td>
    </tr>
  );
};
