import { useState, useEffect } from "react";
import { useChallengeStore } from "../../../store/challengeStore";
import { useCategoryStore } from "../../../store/categoryStore";
import TagGroup from "../../common/tag/TagGroup";

export default function ChallengeSpecifications() {
  const { categories, fetchCategories } = useCategoryStore();
  
  // ⭐ Ahora guarda IDs numéricos
  const [selectedCategories, setSelectedCategories] = useState([]);

  const name = useChallengeStore((s) => s.form.name);
  const description = useChallengeStore((s) => s.form.description);
  const updateField = useChallengeStore((s) => s.updateField);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // ⭐ Manejo de selección de categorías (guardamos ID)
  const handleCategoryClick = (categoryName) => {
    const category = categories.find((cat) => cat.name === categoryName);
    if (!category) return;

    setSelectedCategories((prev) =>
      prev.includes(category.id)
        ? prev.filter((id) => id !== category.id)
        : [...prev, category.id]
    );

    // Actualiza el store con los IDs seleccionados
    const newIds = selectedCategories.includes(category.id)
      ? selectedCategories.filter((id) => id !== category.id)
      : [...selectedCategories, category.id];
    
    updateField("categoryIds", newIds);
  };

  // ⭐ TagGroup necesita names, convertimos IDs → names
  const getSelectedCategoryNames = () => {
    return selectedCategories
      .map((id) => categories.find((c) => c.id === id)?.name)
      .filter(Boolean);
  };

  return (
    <div className="bg-white p-6 shadow rounded-xl border border-gray-200">
      <h2 className="text-lg font-semibold mb-4">Detalles del reto</h2>
      
      <label className="text-sm text-gray-700">Nombre del reto *</label>
      <input
        type="text"
        className="mt-1 w-full border rounded-lg px-3 py-2"
        placeholder="Escribe el nombre del reto"
        value={name}
        onChange={(e) => updateField("name", e.target.value)}
        required
      />

      <label className="text-sm text-gray-700 mt-4 block">Descripción *</label>
      <textarea
        className="mt-1 w-full border rounded-lg px-3 py-2 h-28"
        placeholder="Describe los objetivos del reto"
        value={description}
        onChange={(e) => updateField("description", e.target.value)}
        required
      />

      <label className="text-sm text-gray-700 mt-4 block">
        Seleccionar categoría *
      </label>
      
      <TagGroup
        categories={categories}
        selectedCategories={getSelectedCategoryNames()}
        onTagClick={handleCategoryClick}
        variant="filled"
        layout="horizontal"
        size="md"
        className="mt-2"
      />
    </div>
  );
}