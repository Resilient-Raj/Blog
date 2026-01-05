import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                // Ideally verify token with backend here, or decode it.
                // For simplicity, we just assume logged in if token exists, 
                // usually we would fetch /auth/me or similar.
                // Since we don't have /auth/me, we rely on the token being valid for requests.
                // We will decode the token to get user info if needed, but let's just store simple state.
                setUser({ token });
            }
            setLoading(false);
        };
        checkUser();
    }, []);

    const login = async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        const { token, user } = response.data; // Ensure backend returns user info if possible, currently login returns just token wait.
        // Login controller returns { token }. 
        // Register controller returns { user, token }.
        // We should probably decode the token or update backend to return user on login.
        // For now, let's just use the token.
        localStorage.setItem('token', token);
        setUser({ token });
        return response.data;
    };

    const register = async (username, email, password) => {
        const response = await api.post('/auth/register', { username, email, password });
        const { token, user } = response.data;
        localStorage.setItem('token', token);
        setUser({ user, token });
        return response.data;
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
