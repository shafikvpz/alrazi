import { useState, useEffect } from 'react';
import { pharmacies as initialPharmacies } from '../data/mockData';

const STORAGE_KEY = 'alrazi_pharmacies';

export const usePharmacies = () => {
    const [pharmacies, setPharmacies] = useState([]);

    useEffect(() => {
        const storedPharmacies = localStorage.getItem(STORAGE_KEY);
        if (storedPharmacies) {
            setPharmacies(JSON.parse(storedPharmacies));
        } else {
            // Initialize with mock data if no storage exists
            setPharmacies(initialPharmacies);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPharmacies));
        }
    }, []);

    const addPharmacy = (pharmacy) => {
        const newPharmacy = {
            ...pharmacy,
            id: Date.now(), // Simple ID generation
        };
        const updatedPharmacies = [...pharmacies, newPharmacy];
        setPharmacies(updatedPharmacies);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPharmacies));
        return newPharmacy;
    };

    const updatePharmacyLocation = (id, lat, lng) => {
        const updatedPharmacies = pharmacies.map(p =>
            p.id === id ? { ...p, lat, lng } : p
        );
        setPharmacies(updatedPharmacies);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPharmacies));
    };

    return { pharmacies, addPharmacy, updatePharmacyLocation };
};
