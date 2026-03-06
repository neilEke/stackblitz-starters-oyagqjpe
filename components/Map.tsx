'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function Map({ locations = [] }: { locations?: any[] }) {
  return (
    <div className="h-[500px] w-full rounded-lg overflow-hidden border shadow-inner">
      <MapContainer 
        center={[51.505, -0.09]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[51.505, -0.09]}>
          <Popup>Base of Operations</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}