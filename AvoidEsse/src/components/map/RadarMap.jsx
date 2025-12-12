import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import { useMemo } from "react";

export default function RadarMap({ points = [] }) {
  // Center on North-Eastern India
  const defaultCenter = useMemo(() => ({ lat: 26.2006, lng: 92.9376 }), []);

  // North-Eastern states and districts coordinates
  const northeastCoords = {
    // Assam
    "Guwahati": { lat: 26.1445, lng: 91.7362 },
    "Dibrugarh": { lat: 27.4728, lng: 95.0019 },
    "Jorhat": { lat: 26.7500, lng: 94.2167 },
    "Tinsukia": { lat: 27.4833, lng: 95.3667 },
    "Nagaon": { lat: 26.3500, lng: 92.6833 },
    "Karimganj": { lat: 24.8667, lng: 92.3500 },
    "Silchar": { lat: 24.8167, lng: 92.8000 },
    "Tezpur": { lat: 26.6331, lng: 92.7925 },
    
    // Arunachal Pradesh
    "Itanagar": { lat: 27.0844, lng: 93.6053 },
    "Tawang": { lat: 27.5881, lng: 91.8655 },
    "Pasighat": { lat: 28.0667, lng: 95.3333 },
    
    // Manipur
    "Imphal": { lat: 24.8170, lng: 93.9368 },
    "Senapati": { lat: 25.2667, lng: 94.0167 },
    "Churachandpur": { lat: 24.3333, lng: 93.6833 },
    
    // Meghalaya
    "Shillong": { lat: 25.5788, lng: 91.8933 },
    "Tura": { lat: 25.5167, lng: 90.2167 },
    "Jowai": { lat: 25.4333, lng: 92.2000 },
    
    // Mizoram
    "Aizawl": { lat: 23.7271, lng: 92.7176 },
    "Lunglei": { lat: 22.8833, lng: 92.7333 },
    "Champhai": { lat: 23.4667, lng: 93.3333 },
    
    // Nagaland
    "Kohima": { lat: 25.6751, lng: 94.1083 },
    "Dimapur": { lat: 25.9000, lng: 93.7333 },
    "Mokokchung": { lat: 26.3333, lng: 94.5167 },
    
    // Tripura
    "Agartala": { lat: 23.8315, lng: 91.2862 },
    "Udaipur": { lat: 23.5333, lng: 91.4833 },
    "Dharmanagar": { lat: 24.3667, lng: 92.1667 },
    
    // Sikkim
    "Gangtok": { lat: 27.3314, lng: 88.6138 },
    "Namchi": { lat: 27.1667, lng: 88.3500 },
    "Mangan": { lat: 27.5167, lng: 88.5333 }
  };

  // Transform data to map points (North-Eastern focus)
  const mapPoints = points.length > 0 
    ? points.map((item, index) => {
        const coords = northeastCoords[item.district] || { lat: 26.2006, lng: 92.9376 };
        return {
          id: item.id || index + 1,
          name: item.district,
          lat: coords.lat,
          lng: coords.lng,
          risk: item.outbreakRiskScore || 0,
          cases: item.hospitalCaseCount || 0,
          severe: item.severeCaseCount || 0
        };
      })
    : []; // No fallback points - only show real data

  return (
    <div className="w-full h-72 overflow-hidden rounded-xl">
      {mapPoints.length === 0 ? (
        <div className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <div className="text-green-600 text-4xl mb-2">✅</div>
            <p className="text-gray-600 text-sm">No active incidents</p>
            <p className="text-gray-500 text-xs mt-1">All districts are safe</p>
          </div>
        </div>
      ) : (
        <MapContainer
          center={[defaultCenter.lat, defaultCenter.lng]}
          zoom={7}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {mapPoints.map((p) => (
            <CircleMarker
              key={p.id}
              center={[p.lat, p.lng]}
              radius={8 + p.risk * 10}
              pathOptions={{
                color: p.risk > 0.7 ? "#ef4444" : p.risk > 0.5 ? "#f59e0b" : "#10b981",
                fillColor: p.risk > 0.7 ? "#ef4444" : p.risk > 0.5 ? "#f59e0b" : "#10b981",
                fillOpacity: 0.6,
                weight: 2,
              }}
            >
              <Tooltip>
                <div className="text-sm">
                  <div className="font-semibold">{p.name}</div>
                  <div>Risk: {(p.risk * 100)}%</div>
                  <div>Cases: {p.cases || 0}</div>
                  <div>Severe: {p.severe || 0}</div>
                </div>
              </Tooltip>
            </CircleMarker>
          ))}
        </MapContainer>
      )}
    </div>
  );
}


