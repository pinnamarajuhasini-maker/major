import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogIn, Key, Mail, Shield, User } from "lucide-react";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    // Quick login helper
    const handleQuickLogin = async (demoEmail, demoPassword) => {
        setError("");
        setLoading(true);
        try {
            await login(demoEmail, demoPassword);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container flex-center" style={{ minHeight: "80vh" }}>
            <div className="glass-card auth-form-card">
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <LogIn size={40} style={{ color: "var(--primary)", marginBottom: "0.5rem" }} />
                    <h2 style={{ fontSize: "1.75rem" }}>Welcome Back</h2>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: "0.25rem" }}>
                        Sign in to manage your placement profile
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: "rgba(239, 68, 68, 0.1)",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        color: "#ef4444",
                        padding: "0.75rem 1rem",
                        borderRadius: "var(--radius-sm)",
                        fontSize: "0.875rem",
                        marginBottom: "1.5rem",
                        textAlign: "center"
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="email">
                            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                <Mail size={14} /> Email Address
                            </div>
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="form-input"
                            placeholder="your.name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group" style={{ marginBottom: "2rem" }}>
                        <label className="form-label" htmlFor="password">
                            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                <Key size={14} /> Password
                            </div>
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="form-input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={loading}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: "100%", padding: "0.85rem" }}
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Login"}
                    </button>
                </form>

                <p style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "0.875rem", marginTop: "1.5rem" }}>
                    Don't have an account? <Link to="/register" style={{ color: "var(--primary)", fontWeight: 500 }}>Create one</Link>
                </p>

                {/* Quick demo sign-in options */}
                <div style={{ marginTop: "2rem", borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em", textAlign: "center", marginBottom: "1rem" }}>
                        Demo Quick Access
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                        <button
                            onClick={() => handleQuickLogin("admin@placement.com", "AdminPassword123")}
                            className="btn btn-secondary btn-sm"
                            style={{ display: "flex", gap: "0.4rem", padding: "0.6rem" }}
                            disabled={loading}
                        >
                            <Shield size={14} style={{ color: "var(--primary)" }} /> Sign In Admin
                        </button>
                        <button
                            onClick={() => handleQuickLogin("john.doe@gmail.com", "Password123")}
                            className="btn btn-secondary btn-sm"
                            style={{ display: "flex", gap: "0.4rem", padding: "0.6rem" }}
                            disabled={loading}
                        >
                            <User size={14} style={{ color: "var(--secondary)" }} /> Sign In Student
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
