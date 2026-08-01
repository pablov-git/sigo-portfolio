import { useEffect, useRef, useCallback } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { createRoot } from "react-dom/client";
import ChallengePopup from "./ChallengePopup";
import { useNavigate } from "react-router-dom";

export default function Map({ challenges = [], disableUserLocation = false }) {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const markers = useRef([]);
  const openPopup = useRef(null);
  const navigate = useNavigate();

  const handleJoin = useCallback(
    (challenge) => {
      navigate(`/retos/${challenge.id}`, { state: { challenge } });
    },
    [navigate]
  );

  useEffect(() => {
    if (!mapContainer.current) return;

    // Si el mapa no existe, crearlo
    if (!map.current) {
      map.current = new maplibregl.Map({
        container: mapContainer.current,
        style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
        center: [-3.7, 40.4],
        zoom: 5,
      });

      map.current.addControl(new maplibregl.NavigationControl(), "top-right");

      // Recuperación automática de WebGL
      const canvas = map.current.getCanvas();

      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        console.warn("⚠️ WebGL perdido, reconstruyendo mapa…");

        // Eliminar mapa muerto
        try {
          map.current?.remove();
        } catch {
          // vacío a propósito
        }

        map.current = null;

        // Forzar re-render del mapa al siguiente ciclo
        setTimeout(() => {
          if (mapContainer.current) {
            map.current = new maplibregl.Map({
              container: mapContainer.current,
              style:
                "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
              center: [-3.7, 40.4],
              zoom: 5,
            });

            map.current.addControl(
              new maplibregl.NavigationControl(),
              "top-right"
            );
          }
        }, 80);
      });

      canvas.addEventListener("webglcontextrestored", () => {
        console.warn("WebGL restaurado");
      });
    }

    // LIMPIAR MARCADORES ANTERIORES
    markers.current.forEach((m) => m.remove());
    markers.current = [];

    challenges.forEach((c) => {
      if (!c.lat || !c.lng || isNaN(c.lat) || isNaN(c.lng)) return;

      // Render Popup React
      const popupNode = document.createElement("div");
      createRoot(popupNode).render(
        <ChallengePopup challenge={c} onJoin={() => handleJoin(c)} />
      );

      const popup = new maplibregl.Popup({
        offset: 15,
        closeButton: false,
        closeOnClick: false,
        maxWidth: "none",
      }).setDOMContent(popupNode);

      popup.on("open", () => {
        const el = popup.getElement();
        el.querySelector(".maplibregl-popup-content")
          ?.classList.add("!p-0", "!bg-transparent", "!shadow-none");
        el.querySelector(".maplibregl-popup-tip")?.classList.add("hidden");
      });

      // Marcador
      const marker = new maplibregl.Marker({ color: "#16a34a" })
        .setLngLat([c.lng, c.lat])
        .setPopup(popup)
        .addTo(map.current);

      marker.getElement().style.cursor = "pointer";

      marker.getElement().addEventListener("click", () => {
        if (openPopup.current && openPopup.current !== popup) {
          openPopup.current.remove();
        }
        openPopup.current = popup;
      });

      markers.current.push(marker);
    });

    // CENTRADO DEL MAPA
    function fitToChallenges() {
      if (challenges.length === 0) return;
      const bounds = new maplibregl.LngLatBounds();
      challenges.forEach((c) => bounds.extend([c.lng, c.lat]));
      map.current.fitBounds(bounds, { padding: 80, maxZoom: 14 });
    }

    if (!disableUserLocation && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          map.current.flyTo({
            center: [pos.coords.longitude, pos.coords.latitude],
            zoom: 10,
          }),
        () => fitToChallenges(),
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      fitToChallenges();
    }
  }, [challenges, disableUserLocation, handleJoin]);

  return (
    <div
      ref={mapContainer}
      className="w-full h-full"
    />
  );
}
