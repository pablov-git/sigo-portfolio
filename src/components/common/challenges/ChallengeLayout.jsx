import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import ChallengeFilter from "./ChallengeFilter";
import ChallengeList from "./ChallengeList";
import Map from "./Map";

import TagGroup from "../../common/tag/TagGroup";
import useChallengeStore from "../../../store/challengeStore";

import MapIcon from "../../../assets/icons/geo-pin.svg";
import ListIcon from "../../../assets/icons/tabler_list.svg";

export default function ChallengeLayout() {
  const location = useLocation();

  const {
    challenges,
    categories,
    fetchChallenges,
    fetchCategories,
    loading,
  } = useChallengeStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategoryNames, setActiveCategoryNames] = useState([]);
  const [viewMode, setViewMode] = useState(
    location.state?.openMap ? "map" : "list"
  );

  useEffect(() => {
    fetchChallenges();
    fetchCategories();
  }, [fetchChallenges, fetchCategories]);

  // Categorías dinámicas
  const categoryTags = categories.map((c) => ({
    id: c.id,
    name: c.name,
    displayName: c.displayName || c.name,
  }));

  // Challenges mapeados para manejar múltiples categorías
  const mappedChallenges = (challenges || []).map((c) => {
    const challengeCategories = c.categories || [];
    const categoryNames = challengeCategories.map(cat => cat.name);
    
    return {
      ...c,
      title: c.name,
      image: c.challengeImageUrl,
      lat: c.challengeLatitude,
      lng: c.challengeLongitude,
      categoryNames: categoryNames,
      // Para compatibilidad con ChallengeCard que espera categoryName singular
      categoryName: categoryNames[0] || null,
    };
  });

  // Filtrado usando categoryName
  const filteredChallenges = mappedChallenges.filter((c) => {
    const matchesSearch =
      c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.locationName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    // Si no hay categorías seleccionadas, mostrar todos
    if (activeCategoryNames.length === 0) return true;

    // Verificar si alguna de las categorías del challenge coincide
    return c.categoryNames.some(catName => 
      activeCategoryNames.includes(catName)
    );
  });

  // Handler
  const handleCategoryToggle = (categoryName) => {
    setActiveCategoryNames((prev) => {
      if (categoryName === null) return [];

      return prev.includes(categoryName)
        ? prev.filter((name) => name !== categoryName)
        : [...prev, categoryName];
    });
  };

  return (
    <div className="px-6 pt-14 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto py-10 px-4">

        {/* Título */}
        <div className="mb-8">
          <h1 className="text-h1 font-heading text-neutral-900">Encuentra retos</h1>
          <p className="text-body text-neutral-600 mt-2">
            Explora retos según tu tipo de impacto preferido
          </p>
        </div>

        {/* Input + botones */}
        <div className="flex items-start justify-between mb-4 gap-4">
          <div className="flex-1 min-w-0">
            <ChallengeFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          </div>

          <div className="flex gap-2 flex-shrink-0 mt-1">
            <button
              onClick={() => setViewMode("map")}
              className={`
                group px-5 py-3 rounded-lg border text-sm font-semibold 
                flex items-center gap-2 cursor-pointer transition-all duration-200
                ${
                  viewMode === "map"
                    ? "bg-primary-700 text-white border-primary-700"
                    : "bg-neutral-100 text-neutral-700 border-neutral-300 hover:bg-primary-100 hover:text-white hover:border-primary-700"
                }
              `}
            >
              <img
                src={MapIcon}
                className={`w-4 h-4 ${viewMode === "map" ? "brightness-0 invert" : ""}`}
              />
              Mapa
            </button>

            <button
              onClick={() => setViewMode("list")}
              className={`
                group px-5 py-3 rounded-lg border text-sm font-semibold 
                flex items-center gap-2 cursor-pointer transition-all duration-200
                ${
                  viewMode === "list"
                    ? "bg-primary-700 text-white border-primary-700"
                    : "bg-neutral-100 text-neutral-700 border-neutral-300 hover:bg-primary-100 hover:text-white hover:border-primary-700"
                }
              `}
            >
              <img
                src={ListIcon}
                className={`w-4 h-4 ${viewMode === "list" ? "brightness-0 invert" : ""}`}
              />
              Lista
            </button>
          </div>
        </div>

        {/* Categorías */}
        <TagGroup
          categories={categoryTags}
          selectedCategories={activeCategoryNames}
          onTagClick={handleCategoryToggle}
          showAllOption={true}
          className="mb-6"
        />

        {/* Lista o mapa */}
        {loading ? (
          <p className="text-center py-10 text-neutral-500">Cargando retos...</p>
        ) : viewMode === "list" ? (
          <ChallengeList challenges={filteredChallenges} />
        ) : (
          <div className="h-[550px] rounded-xl overflow-hidden mt-4">
            <Map challenges={filteredChallenges} />
          </div>
        )}
      </div>
    </div>
  );
}