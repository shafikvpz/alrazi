import { useState, useEffect } from 'react';

const STORAGE_KEY = 'alrazi_visits';

export const useVisits = () => {
    const [visits, setVisits] = useState([]);

    useEffect(() => {
        const storedVisits = localStorage.getItem(STORAGE_KEY);
        if (storedVisits) {
            setVisits(JSON.parse(storedVisits));
        }
    }, []);

    const addVisit = (visit) => {
        const newVisits = [...visits, { ...visit, timestamp: new Date().toISOString() }];
        setVisits(newVisits);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newVisits));
    };

    const getVisitsByDate = (dateString) => {
        return visits.filter(v => v.date === dateString);
    };

    return { visits, addVisit, getVisitsByDate };
};
