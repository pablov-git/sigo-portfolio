import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { demoAccounts } from "../../mocks/mockDatabase";
import { useAuthStore } from "../../store/authStore";
import useAccessibleDialog from "../../hooks/useAccessibleDialog";

const dashboardRoutes = {
  PLATFORM_ADMIN: "/dashboard/admin",
  SPONSOR: "/dashboard/empresa",
  ONG_ADMIN: "/dashboard/organizacion",
  USER: "/retos",
};

export default function LoginForm({ onClose = () => {}, triggerButtonRef }) {
  const navigate = useNavigate();
  const { login, isLoading, clearError } = useAuthStore();
  const [loginError, setLoginError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: demoAccounts[0].email,
      password: demoAccounts[0].password,
    },
  });

  const dialogRef = useAccessibleDialog(true, onClose, null, triggerButtonRef);

  const completeLogin = async (email, password) => {
    setLoginError("");
    clearError();

    const result = await login(email, password);
    if (!result.success) {
      setLoginError(result.error || "No se ha podido iniciar sesión.");
      return;
    }

    const currentUser = result.user || useAuthStore.getState().currentUser;
    onClose();
    navigate(dashboardRoutes[currentUser?.role] || "/retos");
  };

  const onSubmit = ({ email, password }) => completeLogin(email, password);

  const handleDemoAccount = (account) => {
    setValue("email", account.email, { shouldValidate: true });
    setValue("password", account.password, { shouldValidate: true });
    completeLogin(account.email, account.password);
  };

  return (
    <div
      id="loginDialog"
      ref={dialogRef}
      className="bg-white rounded-xl shadow-xl w-full max-w-md relative p-8 text-neutral-900"
      onClick={(event) => event.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="loginTitle"
      aria-describedby="loginDescription"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 text-neutral-600 hover:text-neutral-800 text-2xl font-bold transition cursor-pointer"
        aria-label="Cerrar ventana de inicio de sesión"
      >
        ×
      </button>

      <h2 id="loginTitle" className="text-h2 font-heading text-neutral-900 text-center mb-2">
        Acceso a la demo de SI-GO
      </h2>

      <p id="loginDescription" className="text-neutral-700 text-center mb-5 text-body">
        Elige un perfil de prueba o utiliza sus credenciales.
      </p>

      <div className="grid grid-cols-2 gap-2 mb-5" aria-label="Perfiles de demostración">
        {demoAccounts.map((account) => (
          <button
            key={account.email}
            type="button"
            onClick={() => handleDemoAccount(account)}
            disabled={isLoading}
            className="rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-sm font-medium text-primary-800 hover:bg-primary-100 disabled:opacity-60"
          >
            {account.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <div>
          <label htmlFor="email" className="block text-neutral-800 font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            data-dialog-first-focus
            className={`w-full px-3 py-2 border rounded-lg text-neutral-900 focus:ring-2 focus:ring-primary-300 focus:outline-none ${
              errors.email ? "border-red-500" : "border-neutral-300"
            }`}
            {...register("email", {
              required: "El email es obligatorio",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Formato de email inválido",
              },
            })}
            onInput={() => setLoginError("")}
          />
          {errors.email && <p className="text-red-500 text-small mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-neutral-800 font-medium mb-1">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className={`w-full px-3 py-2 border rounded-lg text-neutral-900 focus:ring-2 focus:ring-primary-300 focus:outline-none ${
              errors.password ? "border-red-500" : "border-neutral-300"
            }`}
            {...register("password", {
              required: "La contraseña es obligatoria",
              minLength: { value: 8, message: "Debe tener al menos 8 caracteres" },
            })}
            onInput={() => setLoginError("")}
          />
          {errors.password && <p className="text-red-500 text-small mt-1">{errors.password.message}</p>}
        </div>

        {loginError && (
          <p className="text-red-600 text-small" role="alert" aria-live="assertive">
            {loginError}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="bg-primary-700 text-white text-button py-2 px-4 rounded-lg hover:bg-primary-600 transition cursor-pointer disabled:opacity-60"
        >
          {isLoading ? "Accediendo..." : "Iniciar sesión"}
        </button>

        <p className="text-center text-neutral-500 text-xs">
          Los datos y las operaciones de esta versión son simulados y se reinician al recargar.
        </p>
      </form>
    </div>
  );
}
