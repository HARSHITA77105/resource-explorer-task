// MapComponent.jsx
import React, { useState } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const MapComponent = ({ onSelectLocation }) => {
    const [selectedLocation, setSelectedLocation] = useState(null);

    const handleMapClick = (event) => {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        setSelectedLocation({ lat, lng });
        onSelectLocation({ lat, lng }); // Pass coordinates to parent
    };

    return (
        <LoadScript googleMapsApiKey="YOUR_API_KEY">
            <GoogleMap
                mapContainerStyle={{ height: "400px", width: "800px" }}
                onClick={handleMapClick}
                defaultZoom={10}
                defaultCenter={{ lat: -3.745, lng: -74.035 }}
            >
                {selectedLocation && (
                    <Marker position={selectedLocation} />
                )}
            </GoogleMap>
        </LoadScript>
    );
};

export default MapComponent;
