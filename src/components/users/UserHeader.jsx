import { useRef } from "react";
import DefaultAvatar from "../../assets/icons/avatar-user.svg";

export default function UserHeader({
  name,
  avatar,
  email,
  about,
  onEdit,
  showEdit = true,
  showEmail = true,
  showAbout = true,
}) {
  const avatarToShow = avatar ? avatar : DefaultAvatar;
  const editBtnRef = useRef(null);

  return (
    <div className="w-full mx-auto bg-neutral-50/60 border border-neutral-200 shadow rounded-xl p-8 relative font-body">

      {showEdit && (
        <button
          ref={editBtnRef}
          onClick={() => onEdit(editBtnRef)}
          className="absolute top-4 right-4 border border-primary-700 text-primary-700 px-4 py-2 rounded-lg text-button hover:bg-primary-100 cursor-pointer"
        >
          Editar
        </button>
      )}

      <div className="flex flex-col md:flex-row items-start gap-8">
        <div className="flex items-start gap-6">
          <img
            src={avatarToShow}
            alt="Avatar"
            className="w-22 h-22 rounded-full object-cover p-1 border-2 border-primary-700"
          />

          <div>
            {/* Nombre */}
            <p className="text-small text-primary-700 font-semibold">Nombre</p>
            <p className="text-body text-neutral-900">{name}</p>

            {/* Email */}
            {showEmail && (
              <>
                <p className="text-small text-primary-700 font-semibold mt-4">
                  Email
                </p>
                <p className="text-body text-neutral-900">{email}</p>
              </>
            )}

            {/* Sobre mí */}
            {showAbout && (
              <>
                <p className="text-small text-primary-700 font-semibold mt-4">
                  Sobre mí
                </p>
                <p className="text-body text-neutral-700 max-w-md">
                  {about || "Descripción"}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
