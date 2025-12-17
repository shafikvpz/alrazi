import React, { useState } from 'react';
import { MapPin, Save, Navigation } from 'lucide-react';
import { getCurrentLocation } from '../utils/geolocation';

const PharmacyRegistration = ({ salesmen, onRegister }) => {
    const [formData, setFormData] = useState({
        name: '',
        area: '',
        salesmanId: '',
        lat: null,
        lng: null
    });
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [locationError, setLocationError] = useState(null);

    const handleGetLocation = async () => {
        setLoadingLocation(true);
        setLocationError(null);
        try {
            const position = await getCurrentLocation();
            setFormData(prev => ({
                ...prev,
                lat: position.latitude,
                lng: position.longitude
            }));
        } catch (error) {
            setLocationError("Could not get location. Please ensure GPS is enabled.");
        } finally {
            setLoadingLocation(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.lat || !formData.lng) {
            setLocationError("Please capture the location first.");
            return;
        }
        onRegister({
            ...formData,
            salesmanId: parseInt(formData.salesmanId)
        });
        // Reset form
        setFormData({
            name: '',
            area: '',
            salesmanId: '',
            lat: null,
            lng: null
        });
        alert("Pharmacy Registered Successfully!");
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <MapPin className="text-blue-600" />
                Register New Pharmacy
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pharmacy Name</label>
                    <input
                        type="text"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="e.g. Life Pharmacy - Downtown"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Area / Emirates</label>
                    <select
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        value={formData.area}
                        onChange={e => setFormData({ ...formData, area: e.target.value })}
                    >
                        <option value="">Select Area</option>
                        <option value="Dubai">Dubai</option>
                        <option value="Ajman">Ajman</option>
                        <option value="Fujairah">Fujairah</option>
                        <option value="Sharjah">Sharjah</option>
                        <option value="Abu Dhabi">Abu Dhabi</option>
                        <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                        <option value="Umm Al Quwain">Umm Al Quwain</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Salesman</label>
                    <select
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        value={formData.salesmanId}
                        onChange={e => setFormData({ ...formData, salesmanId: e.target.value })}
                    >
                        <option value="">Select Salesman</option>
                        {salesmen.map(s => (
                            <option key={s.id} value={s.id}>{s.name} - {s.area}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location Coordinates</label>

                    <div className="flex items-center gap-4 mb-2">
                        <button
                            type="button"
                            onClick={handleGetLocation}
                            disabled={loadingLocation}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                        >
                            <Navigation size={18} />
                            {loadingLocation ? 'Getting Location...' : 'Get Current Location'}
                        </button>

                        {formData.lat && (
                            <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                                <MapPin size={16} />
                                Location Captured
                            </span>
                        )}
                    </div>

                    {locationError && (
                        <p className="text-sm text-red-600 mt-1">{locationError}</p>
                    )}

                    {formData.lat && (
                        <div className="text-xs text-gray-500 mt-2 font-mono">
                            Lat: {formData.lat.toFixed(6)}, Lng: {formData.lng.toFixed(6)}
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-100"
                >
                    <Save size={20} />
                    Register Pharmacy
                </button>
            </form>
        </div>
    );
};

export default PharmacyRegistration;
