import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Haritayı otomatik odaklamak için daha güvenli bileşen
function ChangeView({ center }) {
  const map = useMap();

  useEffect(() => {
    // Koordinatların varlığını ve doğruluğunu kontrol et
    if (center && Array.isArray(center) && center.length === 2) {
      map.setView(center, 4, { animate: true });
    }
  }, [center, map]);

  return null;
}

const EmpireMap = ({ coordinates, color, name }) => {
  // Koordinat gelmediyse haritayı hiç yükleme (Hata önleyici)
  if (!coordinates || !Array.isArray(coordinates)) {
    return <div className="map-error">Harita verisi yüklenemedi.</div>;
  }

  const customIcon = new L.Icon({
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  return (
    <div
      className="leaflet-map-container"
      style={{ height: "400px", width: "100%" }}
    >
      <MapContainer
        center={coordinates}
        zoom={4}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%", borderRadius: "20px" }}
      >
        <ChangeView center={coordinates} />

        <TileLayer
          attribution="&copy; CartoDB"
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <Circle
          center={coordinates}
          pathOptions={{
            fillColor: color,
            color: color,
            weight: 2,
            fillOpacity: 0.2,
          }}
          radius={500000}
        />

        <Marker position={coordinates} icon={customIcon}>
          <Popup>
            <strong>{name}</strong>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default EmpireMap;
