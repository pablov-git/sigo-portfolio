import { useEffect } from "react";
import useChallengeStore from "../../../store/challengeStore";
import Map from "./Map";

export default function MapPage() {
  const { challenges, fetchChallenges, loading } = useChallengeStore();

  useEffect(() => {
    fetchChallenges();
  }, [fetchChallenges]);

  const mappedChallenges = (challenges || []).map((challenge) => ({
    ...challenge,
    title: challenge.title || challenge.name,
    type: challenge.categories?.[0]?.displayName || "Reto",
    lat: challenge.challengeLatitude,
    lng: challenge.challengeLongitude,
    location: challenge.locationName,
  }));

  return (
    <div className="mt-14 px-6">
      <div className="max-w-7xl mx-auto py-10 px-4">
        <div className="mb-6">
          <h1 className="text-h1 font-heading text-neutral-900">Mapa de retos</h1>
          <p className="mt-2 text-neutral-600">Explora las actividades disponibles por ubicación.</p>
        </div>
        <div className="h-[700px] rounded-2xl overflow-hidden shadow-lg bg-neutral-50">
          {loading ? (
            <div className="flex h-full items-center justify-center text-neutral-500">Cargando mapa...</div>
          ) : (
            <Map challenges={mappedChallenges} />
          )}
        </div>
      </div>
    </div>
  );
}
