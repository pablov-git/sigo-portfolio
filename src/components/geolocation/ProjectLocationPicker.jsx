import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export default function ProjectLocationPicker({ register, setValue, errors }) {
  const mapRef = useRef(null);
  const mapContainer = useRef(null);
  const markerRef = useRef(null);
  const [coords, setCoords] = useState({ lat: 40.4168, lon: -3.7038 });

  // INIT MAP
  useEffect(() => {
    if (mapRef.current) return;

    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json", 
      center: [coords.lon, coords.lat],
      zoom: 6, 
    });

    markerRef.current = new maplibregl.Marker({
      color: "#16a34a",
      draggable: true,
    })
      .setLngLat([coords.lon, coords.lat])
      .addTo(mapRef.current);

    // Cuando se arrastra el marker
    markerRef.current.on("dragend", () => {
      const lngLat = markerRef.current.getLngLat();
      setCoords({ lat: lngLat.lat, lon: lngLat.lng });
      setValue("lat", lngLat.lat);
      setValue("lon", lngLat.lng);

      // Reverse geocoding
      fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lngLat.lat}&lon=${lngLat.lng}`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data?.display_name) setValue("city", data.display_name);
        });
    });
  }, []);

  // Cuando cambian coords → mueve mapa y marker
  useEffect(() => {
    if (!mapRef.current) return;

    mapRef.current.flyTo({
      center: [coords.lon, coords.lat],
      zoom: 7,
    });

    if (markerRef.current) {
      markerRef.current.setLngLat([coords.lon, coords.lat]);
    }
  }, [coords]);

  // Geocode al escribir ciudad (con debounce)
  useEffect(() => {
    const cityInput = document.querySelector("input[name='city']");
    if (!cityInput) return;

    let timeout;

    const handler = () => {
      const query = cityInput.value;
      if (query.length < 3) return;

      clearTimeout(timeout);
      timeout = setTimeout(async () => {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
            query
          )}&format=json&limit=1`
        );
        const data = await res.json();

        if (data.length > 0) {
          const { lat, lon } = data[0];
          setCoords({ lat: parseFloat(lat), lon: parseFloat(lon) });
          setValue("lat", lat);
          setValue("lon", lon);
        }
      }, 600);
    };

    cityInput.addEventListener("input", handler);

    return () => {
      clearTimeout(timeout);
      cityInput.removeEventListener("input", handler);
    };
  }, [setValue]);

  return (
    <div className="space-y-2">
      <div ref={mapContainer} className="w-full h-64 rounded-lg border" />
      {errors.lat && (
        <p className="text-red-500 text-sm">Debes seleccionar una ubicación</p>
      )}
    </div>
  );
}
