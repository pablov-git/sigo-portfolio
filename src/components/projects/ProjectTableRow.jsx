import { StatusBadge } from '../common/badge/StatusBadge'
import EditIcon from '../../assets/icons/material-symbols_edit-outline-rounded.svg'
import EyeIcon from '../../assets/icons/ri_eye-line.svg'
import DeleteIcon from '../../assets/icons/trash-2.svg'

export const ProjectTableRow = ({ project, onEdit, onView, onDelete }) => {

  const getStatus = (p) => {
    if (!p.isVerified) return "Borrador";
    if (p.isActive === false) return "Cancelado";
    if (p.endDate && new Date(p.endDate) < new Date()) return "Finalizado";
    return "Activo";
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="px-6 py-4 text-sm text-gray-900">{project.projectName}</td>

      <td className="px-6 py-4">
        <StatusBadge status={getStatus(project)} />
      </td>

      <td className="px-6 py-4 text-sm text-gray-600">{project.createdAt}</td>
      <td className="px-6 py-4 text-sm text-gray-900">{project.challengesCount || 0}</td>
      <td className="px-6 py-4 text-sm text-gray-900">{project.participantsCount || 0}</td>

      <td className="px-6 py-4">
        <div className="flex gap-2">
          {/* Botón editar */}
          {onEdit && (
            <button
              onClick={() => onEdit(project)}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              aria-label="Editar"
            >
              <img src={EditIcon} alt="Editar" className="w-5 h-5" />
            </button>
          )}

          {/* Botón ver */}
          <button
            onClick={() => onView?.(project)}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            aria-label="Ver"
          >
            <img src={EyeIcon} alt="Ver" className="w-5 h-5" />
          </button>

          {/* Botón eliminar */}
          {onDelete && (
            <button
              onClick={() => onDelete(project.id)}
              className="p-2 hover:bg-red-100 rounded-lg transition-colors"
              aria-label="Eliminar"
            >
              <img src={DeleteIcon} alt="Eliminar" className="w-5 h-5" />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};
