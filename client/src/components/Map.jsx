import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function Routing({ pickup, drop }) {
  const map = useMap();

  useEffect(() => {
    if (!pickup || !drop) return;

    const control = L.Routing.control({
      waypoints: [
        L.latLng(pickup.lat, pickup.lng),
        L.latLng(drop.lat, drop.lng),
      ],
      lineOptions: { styles: [{ color: "blue", weight: 5 }] },
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
    }).addTo(map);

    return () => map.removeControl(control);
  }, [pickup, drop, map]);

  return null;
}

export default function Map({ pickup, drop }) {
  if (!pickup) {
    return (
      <div style={{ height: "400px", border: "1px solid #ccc" }}>
        📍 Select pickup location
      </div>
    );
  }

  return (
    <div style={{ height: "400px", width: "100%", marginTop: 10 }}>
      <MapContainer
        center={[pickup.lat, pickup.lng]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap contributors"
        />

        <Marker position={[pickup.lat, pickup.lng]} />

        {drop && (
          <>
            <Marker position={[drop.lat, drop.lng]} />
            <Routing pickup={pickup} drop={drop} />
          </>
        )}
      </MapContainer>
    </div>
  );
}
