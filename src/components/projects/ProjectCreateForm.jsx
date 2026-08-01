import { useForm } from "react-hook-form";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProjectStore } from "../../store/projectStore";
import { useCategoryStore } from "../../store/categoryStore";
import ProjectLocationPicker from "../geolocation/ProjectLocationPicker";
import TagGroup from "../common/tag/TagGroup";

export default function ProjectCreateForm() {
  const navigate = useNavigate();
  const { addProject, loading, error: storeError } = useProjectStore();
  const imageFileRef = useRef(null);
  const { categories, fetchCategories } = useCategoryStore();
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      startDate: "",
      endDate: "",
      city: "",
      lat: "",
      lon: "",
    },
  });

  // Manejo de imagen
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      imageFileRef.current = file;
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Manejo de selección de categorías
  const handleCategoryClick = (categoryName) => {
    const category = categories.find((cat) => cat.name === categoryName);
    if (!category) return;

    setSelectedCategories((prev) =>
      prev.includes(category.id)
        ? prev.filter((id) => id !== category.id)
        : [...prev, category.id]
    );
  };

  // Convertimos IDs → names
  const getSelectedCategoryNames = () => {
    return selectedCategories
      .map((id) => categories.find((c) => c.id === id)?.name)
      .filter(Boolean);
  };

  const onSubmit = async (data) => {
  try {
    if (!data.lat || !data.lon) {
      alert("Por favor selecciona una ubicación");
      return;
    }

    if (selectedCategories.length === 0) {
      alert("Selecciona al menos una categoría");
      return;
    }

    // SIEMPRE usar FormData
    const formData = new FormData();

    formData.append("projectName", data.title);
    formData.append("description", data.description);
    formData.append("startDate", data.startDate);
    formData.append("endDate", data.endDate);
    formData.append("latitude", parseFloat(data.lat));
    formData.append("longitude", parseFloat(data.lon));
    formData.append("city", data.city);

    // Categorías (array)
    selectedCategories.forEach((catId) => {
      formData.append("categoryIds", catId);
    });

    // Imagen opcional
    if (imageFileRef.current) {
      formData.append("image", imageFileRef.current);
    }

    await addProject(formData);

    reset();
    setSelectedCategories([]);
    setImagePreview(null);
    imageFileRef.current = null;

    alert("Proyecto creado exitosamente");
    navigate("/projects");

  } catch (err) {
    console.error("Error al crear proyecto:", err);
    alert(`Error: ${err.message || "No se pudo crear el proyecto"}`);
  }
};

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto p-6 space-y-6">

      {/* TÍTULO */}
      <div className="flex items-center gap-2 mb-6">
        <button type="button" onClick={() => navigate(-1)} className="text-gray-600 text-xl">
          ←
        </button>
        <h1 className="text-3xl font-bold text-black">Crear proyecto</h1>
      </div>

      {/* ERROR DEL STORE */}
      {storeError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {storeError}
        </div>
      )}

      {/* INFORMACIÓN BÁSICA */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-black mb-4">Información básica</h2>

        {/* Nombre */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-2">
            Nombre del proyecto <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("title", { required: "El nombre es obligatorio" })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
        </div>

        {/* Descripción */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-2">
            Descripción <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register("description", { required: "La descripción es obligatoria" })}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
        </div>

        {/* CATEGORÍAS */}
        <label className="block text-sm font-medium text-black mb-2">
          Seleccionar categoría <span className="text-red-500">*</span>
        </label>

        <TagGroup
          categories={categories}
          selectedCategories={getSelectedCategoryNames()}
          onTagClick={handleCategoryClick}
          variant="filled"
          layout="horizontal"
          size="md"
        />
      </div>

      {/* FECHAS */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-black mb-4">Fecha del proyecto</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Fecha de inicio <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register("startDate", { required: "Obligatorio" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-green-500"
            />
            {errors.startDate && <p className="text-red-500 text-sm">{errors.startDate.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Fecha de fin <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register("endDate", { required: "Obligatorio" })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-green-500"
            />
            {errors.endDate && <p className="text-red-500 text-sm">{errors.endDate.message}</p>}
          </div>
        </div>
      </div>

      {/* UBICACIÓN */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-black mb-4">Ubicación</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-black mb-2">
            Ciudad / Dirección <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Escribe ciudad o dirección"
            {...register("city", { required: "La ciudad es obligatoria" })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-black bg-white focus:ring-2 focus:ring-green-500"
          />
          {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
        </div>

        <ProjectLocationPicker register={register} setValue={setValue} errors={errors} />
      </div>

      {/* IMAGEN */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-black mb-4">
          Imagen del proyecto <span className="text-gray-500 text-sm font-normal">(Opcional)</span>
        </h2>

        <label className="cursor-pointer block border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition">
          <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />

          {imagePreview ? (
            <div className="space-y-2">
              <img src={imagePreview} className="w-32 h-32 object-cover mx-auto rounded-lg" />
              <p className="text-sm text-green-600">Imagen seleccionada</p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-4xl">📷</p>
              <p className="text-black">Haz clic para cargar una imagen</p>
              <p className="text-xs text-gray-500">PNG, JPEG</p>
            </div>
          )}
        </label>
      </div>

      <input type="hidden" {...register("lat")} />
      <input type="hidden" {...register("lon")} />

      {/* BOTONES */}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex-1 px-6 py-3 border-2 border-gray-300 text-black rounded-lg hover:bg-gray-50"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-green-400 transition"
        >
          {loading ? "Creando..." : "Crear proyecto"}
        </button>
      </div>
    </form>
  );
}
