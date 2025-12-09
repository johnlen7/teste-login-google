import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for stored user on load
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login - in real app, verify with backend
        if (email && password) {
            const mockUser = {
                name: 'Test User',
                email: email,
                picture: `https://ui-avatars.com/api/?name=${email}&background=random`
            };
            localStorage.setItem('user', JSON.stringify(mockUser));
            setUser(mockUser);
            return { success: true };
        }
        return { success: false, error: 'Invalid credentials' };
    };

    const googleLogin = (credentialResponse) => {
        try {
            const decoded = jwtDecode(credentialResponse.credential);
            const googleUser = {
                name: decoded.name,
                email: decoded.email,
                picture: decoded.picture,
                googleId: decoded.sub
            };
            localStorage.setItem('user', JSON.stringify(googleUser));
            setUser(googleUser);
            return { success: true };
        } catch (error) {
            console.error("Google login error", error);
            return { success: false, error: 'Google login failed' };
        }
    };

    const signup = (userData) => {
        // Mock signup
        const newUser = {
            name: userData.name,
            email: userData.email,
            picture: `https://ui-avatars.com/api/?name=${userData.name}&background=random`
        };
        localStorage.setItem('user', JSON.stringify(newUser));
        setUser(newUser);
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        googleLogin,
        signup,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
