import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('isAuthenticated') === 'true';
    });
    const navigate = useNavigate();

    const login = useCallback(async (username, password) => {
        // Return promise wrapper to simulate network delay for UI loader
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (username === 'testuser' && password === 'Test123') {
                    localStorage.setItem('isAuthenticated', 'true');
                    localStorage.setItem('auth_token', 'dummy-jwt-token-xyz');
                    localStorage.setItem('auth_user', username);
                    // Add role logic (Mocking specific roles based on username)
                    localStorage.setItem('auth_role', username === 'testuser' ? 'admin' : 'user');
                    localStorage.setItem('last_login', new Date().toISOString());

                    setIsAuthenticated(true);
                    resolve({ success: true, role: 'admin' });
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 800);
        });
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        localStorage.removeItem('auth_role');
        // Do not remove user_activities on purpose to map session persistence, or remove it based on requirements
        setIsAuthenticated(false);
        navigate('/login');
    }, [navigate]);

    const getUser = useCallback(() => {
        return {
            username: localStorage.getItem('auth_user') || '',
            role: localStorage.getItem('auth_role') || 'user',
            lastLogin: localStorage.getItem('last_login') || null
        };
    }, []);

    return { isAuthenticated, login, logout, getUser };
};
