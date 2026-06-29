import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const API_URL = "http://localhost:5000/api";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch user on mount if token exists
    useEffect(() => {
        const verifyUser = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const res = await fetch(`${API_URL}/auth/me`, {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (res.ok) {
                    const data = await res.json();
                    setUser(data.student);
                } else {
                    // Invalid token
                    localStorage.removeItem("token");
                }
            } catch (err) {
                console.error("Auth verification failed:", err);
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, []);

    // Login function
    const login = async (email, password) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || "Login failed");
        }

        localStorage.setItem("token", data.token);
        setUser(data.student);
        return data.student;
    };

    // Register function
    const register = async (userData) => {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || "Registration failed");
        }

        localStorage.setItem("token", data.token);
        setUser(data.student);
        return data.student;
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    // Update profile function
    const updateProfile = async (profileData) => {
        const token = localStorage.getItem("token");
        if (!token || !user) throw new Error("Not authenticated");

        const res = await fetch(`${API_URL}/portfolios/${user._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(profileData)
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || "Failed to update profile");
        }

        setUser(data.student);
        return data.student;
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
