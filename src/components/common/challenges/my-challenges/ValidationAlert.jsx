import ClockIcon from "../../../../assets/icons/timer.svg";
import CheckIcon from "../../../../assets/icons/check-finalized.svg";
import ErrorIcon from "../../../../assets/icons/x-circle.svg";
import WarningIcon from "../../../../assets/icons/triangle-warning.svg";

export default function ValidationAlert({ status, title, text }) {
  const map = {
    pending: {
      bg: "bg-blue-50 border-blue-300 text-blue-800",
      iconBg: "bg-white border border-blue-300",
      icon: ClockIcon,
      title: "Tu reto está siendo validado",
      text: "Nuestro equipo está validando tu participación. Te notificaremos lo antes posible.",
      tag: "Pendiente",
      tagBg: "bg-blue-100 text-blue-700",
    },
    rejected: {
      bg: "bg-red-50 border-red-300 text-red-800",
      iconBg: "bg-white border border-red-300",
      icon: ErrorIcon,
      title: "Tu reto ha sido rechazado",
      text: "Nuestro equipo ha rechazado tu validación por X motivo",
      tag: "Cancelado",
      tagBg: "bg-red-100 text-red-700",
    },
    confirmed: {
      bg: "bg-green-50 border-green-300 text-green-800",
      iconBg: "bg-white border border-green-300",
      icon: CheckIcon,
      title: "Tu reto ha sido confirmado correctamente",
      text: "Enhorabuena, has conseguido 1 punto!",
      tag: "Finalizado",
      tagBg: "bg-green-100 text-green-700",
    },
    missingDNI: {
      bg: "bg-yellow-50 border-yellow-300 text-yellow-800",
      iconBg: "bg-white border border-yellow-300",
      icon: WarningIcon,
      title: "Falta el DNI",
      text: "Para poder participar en los retos tienes que completar tu perfil con tu DNI",
      tag: null,
      tagBg: null,
    },
  };

  const cfg = map[status] ?? map.pending;

  return (
    <div className="w-full space-y-2">
      
      {/* Bloque principal */}
      <div className={`w-full p-4 rounded-lg border ${cfg.bg}`}>
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${cfg.iconBg}`}>
            <img src={cfg.icon} className="w-5 h-5" />
          </div>

          <div className="flex-1">
            <p className="font-semibold text-body">
              {title ?? cfg.title}
            </p>

            <p className="text-small mt-1">
              {text ?? cfg.text}
            </p>
          </div>
        </div>
      </div>

      {/* Tag */}
      {cfg.tag && (
        <span className={`text-small px-3 py-1 rounded-lg inline-block ${cfg.tagBg}`}>
          {cfg.tag}
        </span>
      )}
    </div>
  );
}
