import { useState, useEffect, useCallback } from 'react';
import { fetchData } from '../services/api';

export const useFetchData = (username, password) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const responseData = await fetchData(username, password);
            if (Array.isArray(responseData)) {
                setData(responseData);
            } else if (responseData?.data && Array.isArray(responseData.data)) {
                setData(responseData.data);
            } else {
                throw new Error('Received invalid data format from server');
            }
        } catch (err) {
            setError(err.message || 'Error fetching data');
        } finally {
            setLoading(false);
        }
    }, [username, password]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    return { data, loading, error, refetch: loadData };
};
