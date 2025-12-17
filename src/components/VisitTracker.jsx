import React, { useState } from 'react';
import { MapPin, Check, X, AlertCircle, Navigation } from 'lucide-react';
import { calculateDistance, getCurrentLocation } from '../utils/geolocation';

const VisitTracker = ({ salesman, pharmacies, visits, onVisit, onUpdateLocation }) => {
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [locationLoading, setLocationLoading] = useState(null);

    const handleMarkVisit = async (pharmacy) => {
        setLoading(pharmacy.id);
        setError(null);
        setSuccess(null);

        try {
            const position = await getCurrentLocation();
            const distance = calculateDistance(
                position.latitude,
                position.longitude,
                pharmacy.lat,
                pharmacy.lng
            );

            console.log(`Distance to ${pharmacy.name}: ${distance} meters`);

            if (distance <= 100) {
                onVisit(pharmacy.id, "Visited", "Verified by GPS");
                setSuccess(`Successfully marked visit for ${pharmacy.name}`);
            } else {
                setError(`You are too far! Distance: ${Math.round(distance)}m. Must be within 100m.`);
            }
        } catch (err) {
            setError(err.message || "Failed to get location");
        } finally {
            setLoading(null);
        }
    };

    const handleUpdateLocation = async (pharmacy) => {
        setLocationLoading(pharmacy.id);
        setError(null);
        setSuccess(null);

        try {
            const position = await getCurrentLocation();
            onUpdateLocation(pharmacy.id, position.latitude, position.longitude);
            setSuccess(`Updated location for ${pharmacy.name}`);
        } catch (err) {
            setError("Failed to update location: " + err.message);
        } finally {
            setLocationLoading(null);
        }
    };

    const isVisited = (pharmacyId) => {
        return visits.some(v => v.pharmacyId === pharmacyId);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                    Tracking: {salesman.name}
                </h2>
                <p className="text-gray-500">Area: {salesman.area}</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2">
                    <AlertCircle size={20} />
                    {error}
                </div>
            )}

            {success && (
                <div className="bg-green-50 text-green-600 p-4 rounded-lg flex items-center gap-2">
                    <Check size={20} />
                    {success}
                </div>
            )}

            <div className="grid gap-4">
                {pharmacies.map(pharmacy => {
                    const visited = isVisited(pharmacy.id);

                    return (
                        <div key={pharmacy.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                                <h3 className="font-semibold text-gray-800">{pharmacy.name}</h3>
                                <div className="flex items-center text-sm text-gray-500 mt-1">
                                    <MapPin size={16} className="mr-1" />
                                    {pharmacy.area}
                                </div>
                                <div className="text-xs text-gray-400 mt-1 font-mono">
                                    {pharmacy.lat ? `${pharmacy.lat.toFixed(4)}, ${pharmacy.lng.toFixed(4)}` : 'No Location Set'}
                                </div>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <button
                                    onClick={() => handleUpdateLocation(pharmacy)}
                                    disabled={locationLoading === pharmacy.id}
                                    className="px-3 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex items-center gap-1"
                                    title="Update Location"
                                >
                                    <Navigation size={16} />
                                    {locationLoading === pharmacy.id ? '...' : 'Set Loc'}
                                </button>

                                {visited ? (
                                    <span className="flex items-center gap-1 text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full">
                                        <Check size={16} />
                                        Visited
                                    </span>
                                ) : (
                                    <button
                                        onClick={() => handleMarkVisit(pharmacy)}
                                        disabled={loading === pharmacy.id || !pharmacy.lat}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-1 sm:flex-none ${loading === pharmacy.id || !pharmacy.lat
                                                ? 'bg-gray-100 text-gray-400'
                                                : 'bg-blue-600 text-white hover:bg-blue-700'
                                            }`}
                                    >
                                        {loading === pharmacy.id ? 'Verifying...' : 'Mark Visit'}
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default VisitTracker;
