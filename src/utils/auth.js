// Token management
export const getToken = () => {
    return localStorage.getItem("token");
};

export const setToken = (token) => {
    localStorage.setItem("token", token);
};

export const removeToken = () => {
    localStorage.removeItem("token");
};

// User management
export const getUser = () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
};

export const setUser = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
};

export const removeUser = () => {
    localStorage.removeItem("user");
};

// Check if user is authenticated
export const isAuthenticated = () => {
    return !!getToken();
};

// Clear all auth data
export const clearAuth = () => {
    removeToken();
    removeUser();
};
