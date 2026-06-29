import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { UserPlus, User, Mail, Key, GraduationCap, Award } from "lucide-react";

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [department, setDepartment] = useState("Computer Science");
    const [cgpa, setCgpa] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const cgpaNum = parseFloat(cgpa);
        if (isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
            setError("CGPA must be a number between 0 and 10.");
            setLoading(false);
            return;
        }

        try {
            await register({
                name,
                email,
                password,
                department,
                cgpa: cgpaNum,
                role: "student"
            });
            navigate("/dashboard");
        } catch (err) {
            setError(err.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container flex-center" style={{ minHeight: "90vh", padding: "2rem 1rem" }}>
            <div className="glass-card auth-form-card" style={{ maxWidth: "500px" }}>
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <UserPlus size={40} style={{ color: "var(--primary)", marginBottom: "0.5rem" }} />
                    <h2 style={{ fontSize: "1.75rem" }}>Create Account</h2>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: "0.25rem" }}>
                        Register as a student to build your portfolio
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
                        <label className="form-label" htmlFor="name">
                            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                <User size={14} /> Full Name
                            </div>
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="form-input"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            disabled={loading}
                        />
                    </div>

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
                            placeholder="john.doe@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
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

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="department">
                                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                    <GraduationCap size={14} /> Department
                                </div>
                            </label>
                            <select
                                id="department"
                                className="form-input"
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                disabled={loading}
                                style={{ background: "var(--bg-dark)" }}
                            >
                                <option value="Computer Science">Computer Science</option>
                                <option value="Electrical Engineering">Electrical Engineering</option>
                                <option value="Mechanical Engineering">Mechanical Engineering</option>
                                <option value="Civil Engineering">Civil Engineering</option>
                                <option value="Information Technology">Information Technology</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="cgpa">
                                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                    <Award size={14} /> Current CGPA
                                </div>
                            </label>
                            <input
                                type="number"
                                id="cgpa"
                                className="form-input"
                                placeholder="9.15"
                                step="0.01"
                                min="0"
                                max="10"
                                value={cgpa}
                                onChange={(e) => setCgpa(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: "100%", padding: "0.85rem", marginTop: "1rem" }}
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Register Now"}
                    </button>
                </form>

                <p style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "0.875rem", marginTop: "1.5rem" }}>
                    Already have an account? <Link to="/login" style={{ color: "var(--primary)", fontWeight: 500 }}>Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
