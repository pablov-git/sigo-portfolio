export default function ChallengeStatusTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "activo", label: "Activos" },
    { id: "pendiente", label: "Pendientes" },
    { id: "rechazado", label: "Rechazados" },
    { id: "completado", label: "Completados" },
  ];

  return (
    <div className="border-b border-neutral-200 flex gap-8 font-body text-body">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => setActiveTab(t.id)}
          className={`
            pb-2 transition-colors 
            ${activeTab === t.id 
              ? "text-primary-700 border-b-2 border-primary-700 font-semibold" 
              : "text-neutral-600 hover:text-neutral-900 cursor-pointer"
            }
          `}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
