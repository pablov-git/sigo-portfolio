import AvatarOrganization from "../../../../assets/icons/avatar-organization.svg";

export default function ChallengeOrganizationCard({ organization = {} }) {
  const organizationName =
    organization.name || "Organización no especificada";

  const projectName =
    organization.project || "Proyecto no especificado";

  const avatar = organization.avatar || AvatarOrganization;

  return (
    <div className="font-body">

      {/* Título */}
      <h2 className="text-h2 font-heading font-medium text-neutral-900 mb-6">
        Organizador
      </h2>

      <div className="flex items-center gap-5">
        {/* Avatar de la organización */}
        <img
          src={avatar}
          alt="Organizador"
          className="w-16 h-16 rounded-full object-cover"
        />

        <div className="flex flex-col ml-6">
          {/* Nombre */}
          <p className="text-h3 font-medium text-neutral-900">
            {organizationName}
          </p>

          {/* Proyecto */}
          <p className="text-body text-neutral-600 mt-1">
            {projectName}
          </p>
        </div>
      </div>
    </div>
  );
}
