export default function FeatureCard({ icon, title, text }) {
  return (
    <div className="bg-neutral-50/60 border border-neutral-200 rounded-xl p-6 flex flex-col items-center text-center">
      
      {/* Icono */}
      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
        <span className="text-2xl text-primary-600">{icon}</span>
      </div>

      {/* Título */}
      <h3 className="text-lg font-medium text-neutral-900 mb-2">
        {title}
      </h3>

      {/* Texto */}
      <p className="text-neutral-600 text-sm leading-relaxed">
        {text}
      </p>
    </div>
  );
}