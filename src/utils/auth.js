export const setAuthToken = (token) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('auth_token', token);
};

export const isAuthenticated = () => {
    return localStorage.getItem('isAuthenticated') === 'true';
};

export const logout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('auth_token');
};
