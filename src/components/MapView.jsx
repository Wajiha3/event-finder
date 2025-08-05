import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapView({ events }) {
  return (
    <div className="h-64 md:h-96 rounded-lg overflow-hidden">
      <MapContainer 
        center={[51.505, -0.09]} 
        zoom={13} 
        className="h-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {events.map(event => (
          <Marker 
            key={event.id} 
            position={[event.lat, event.lng]}
          />
        ))}
      </MapContainer>
    </div>
  );
}