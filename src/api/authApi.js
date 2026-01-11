import axiosInstance from "./axios";

// Mock API responses (Remove this when connecting to real backend)
const MOCK_MODE = true;

const mockLogin = async (credentials) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (credentials.email === "demo@example.com" && credentials.password === "password123") {
        return {
            data: {
                token: "mock-jwt-token-" + Date.now(),
                user: {
                    id: 1,
                    email: "demo@example.com",
                    name: "Demo User",
                    role: "user",
                },
            },
        };
    }

    throw new Error("Invalid credentials");
};

const mockGetUser = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
        data: {
            id: 1,
            email: "demo@example.com",
            name: "Demo User",
            role: "user",
        },
    };
};

// Authentication API calls
export const authApi = {
    // Login user
    login: async (credentials) => {
        if (MOCK_MODE) {
            return mockLogin(credentials);
        }

        const response = await axiosInstance.post("/auth/login", credentials);
        return response;
    },

    // Logout user
    logout: async () => {
        if (MOCK_MODE) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            return { data: { message: "Logged out successfully" } };
        }

        const response = await axiosInstance.post("/auth/logout");
        return response;
    },

    // Get current user
    getCurrentUser: async () => {
        if (MOCK_MODE) {
            return mockGetUser();
        }

        const response = await axiosInstance.get("/auth/me");
        return response;
    },

    // Register user (optional)
    register: async (userData) => {
        const response = await axiosInstance.post("/auth/register", userData);
        return response;
    },
};

export default authApi;
