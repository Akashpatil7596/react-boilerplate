import { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api/authApi";
import { setToken, setUser, clearAuth, getToken, getUser } from "../utils/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUserState] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Check authentication status on mount
    useEffect(() => {
        const initAuth = async () => {
            const token = getToken();
            const savedUser = getUser();

            if (token && savedUser) {
                setUserState(savedUser);

                // Optionally verify token with backend
                try {
                    const response = await authApi.getCurrentUser();
                    setUserState(response.data);
                    setUser(response.data);
                } catch (err) {
                    // Token invalid, clear auth
                    clearAuth();
                    setUserState(null);
                }
            }

            setLoading(false);
        };

        initAuth();
    }, []);

    // Login function
    const login = async (credentials) => {
        try {
            setError(null);
            const response = await authApi.login(credentials);
            const { token, user } = response.data;

            setToken(token);
            setUser(user);
            setUserState(user);

            return { success: true };
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || "Login failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        }
    };

    // Logout function
    const logout = async () => {
        try {
            await authApi.logout();
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            clearAuth();
            setUserState(null);
        }
    };

    // Update user data
    const updateUser = (userData) => {
        setUser(userData);
        setUserState(userData);
    };

    const value = {
        user,
        loading,
        error,
        login,
        logout,
        updateUser,
        isAuthenticated: !!user,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

export default AuthContext;
