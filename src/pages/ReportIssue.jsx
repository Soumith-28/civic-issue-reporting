import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import IssueForm from '../components/issue/IssueForm';
import { useIssues } from '../context/IssueContext';
import L from 'leaflet';

// Fix icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow
});

function LocationMarker({ position, setPosition }) {
    useMapEvents({
        click(e) {
            // Fetch address from Nominatim
            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.latlng.lat}&lon=${e.latlng.lng}`)
                .then(res => res.json())
                .then(data => {
                    setPosition({
                        lat: e.latlng.lat,
                        lng: e.latlng.lng,
                        address: data.display_name || `Lat: ${e.latlng.lat.toFixed(4)}, Lng: ${e.latlng.lng.toFixed(4)}`
                    });
                })
                .catch(() => {
                    setPosition({
                        lat: e.latlng.lat,
                        lng: e.latlng.lng,
                        address: `Lat: ${e.latlng.lat.toFixed(4)}, Lng: ${e.latlng.lng.toFixed(4)}`
                    });
                });
        },
    });

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
}

export default function ReportIssue() {
    const [selectedLocation, setSelectedLocation] = useState(null);
    const { addIssue } = useIssues();
    const navigate = useNavigate();

    const handleFormSubmit = async (formData) => {
        if (!selectedLocation) return;

        const newIssue = {
            id: Date.now(), // Simple ID generation (backend will replace this mostly)
            ...formData,
            location: selectedLocation.address, // Use the fetched address
            coordinates: [selectedLocation.lat, selectedLocation.lng],
            status: 'Open',
            upvotes: 0,
            timestamp: new Date().toISOString(),
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400", // Placeholder image
            priority: 'Medium' // Default priority
        };

        await addIssue(newIssue);
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-20 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Report an Issue</h1>
                    <p className="mt-2 text-gray-600">Spot a problem? Click on the map and tell us about it.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Size Map Column */}
                    <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200 h-[400px] lg:h-[600px] lg:sticky lg:top-24 relative z-0">
                        <MapContainer
                            center={[12.9141, 74.8560]} // Mangaluru
                            zoom={13}
                            className="h-full w-full"
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <LocationMarker position={selectedLocation} setPosition={setSelectedLocation} />
                        </MapContainer>

                        {!selectedLocation && (
                            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg text-sm font-medium text-blue-700 z-[400] pointer-events-none">
                                👆 Tap on the map to pin location
                            </div>
                        )}
                    </div>

                    {/* Form Column */}
                    <div className="">
                        <IssueForm
                            onSubmit={handleFormSubmit}
                            locationSelected={selectedLocation}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
