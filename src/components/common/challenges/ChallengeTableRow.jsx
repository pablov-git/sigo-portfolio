import { Link } from "react-router-dom";
import { StatusBadge } from "../badge/StatusBadge";
export const ChallengeTableRow = ({ challenge, onEdit, onView, icons = {} }) => {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="px-6 py-4 text-sm text-gray-900">{challenge.name || "Reto X"}</td>
      <td className="px-6 py-4 text-sm text-gray-900">
        {challenge.projectName ? (
          <Link to={`/proyecto/${challenge.projectId}`} className="text-blue-600 hover:underline">
            {challenge.projectName}
          </Link>
        ) : (
          "Proyecto 1"
        )}
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{challenge.createdAt || "01/12/2015"}</td>
      <td className="px-6 py-4">
        <StatusBadge status={challenge.status || "Activo"} />
      </td>
      <td className="px-6 py-4 text-sm text-gray-900">{challenge.participantsCount || 13}</td>
      <td className="px-6 py-4">
        <div className="flex gap-2">
          {onEdit && (
            <button
              onClick={() => onEdit(challenge)}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              aria-label="Editar"
            >
              {icons.edit || <span className="text-gray-600">✏️</span>}
            </button>
          )}
          <button
            onClick={() => onView?.(challenge)}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            aria-label="Ver"
          >
            {icons.eye || <span className="text-gray-600">👁️</span>}
          </button>
        </div>
      </td>
    </tr>
  );
};