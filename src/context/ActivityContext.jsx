import React, { createContext, useContext, useState, useEffect } from 'react';

const ActivityContext = createContext();

export const ActivityProvider = ({ children }) => {
    const [activities, setActivities] = useState(() => {
        const saved = localStorage.getItem('user_activities');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('user_activities', JSON.stringify(activities));
    }, [activities]);

    const logActivity = (action, details = '') => {
        const newActivity = {
            id: Date.now().toString(),
            action,
            details,
            timestamp: new Date().toISOString()
        };
        // Keep last 50 activities to prevent huge storage
        setActivities(prev => Object.freeze([newActivity, ...prev]).slice(0, 50));
    };

    const clearActivity = () => setActivities([]);

    return (
        <ActivityContext.Provider value={{ activities, logActivity, clearActivity }}>
            {children}
        </ActivityContext.Provider>
    );
};

export const useActivity = () => useContext(ActivityContext);
