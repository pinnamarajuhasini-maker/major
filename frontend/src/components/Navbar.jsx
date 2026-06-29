import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { GraduationCap, Briefcase, Search, User, LogOut, LogIn, LayoutDashboard } from "lucide-react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">
                    <GraduationCap size={28} className="floating-icon" style={{ color: "var(--primary)" }} />
                    <span>Career<span className="gradient-text">Hub</span></span>
                </Link>

                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                    <ul className="nav-links">
                        <li>
                            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                Dashboard
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/search" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                                    <Search size={16} /> Portfolios
                                </div>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/jobs" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                                    <Briefcase size={16} /> Jobs
                                </div>
                            </NavLink>
                        </li>
                        {user && (
                            <li>
                                <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                                        <LayoutDashboard size={16} /> Workspace
                                    </div>
                                </NavLink>
                            </li>
                        )}
                    </ul>

                    <div style={{ borderLeft: "1px solid var(--border-color)", paddingLeft: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                        {user ? (
                            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                <div style={{ textAlign: "right" }}>
                                    <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{user.name}</div>
                                    <div style={{ fontSize: "0.75rem", color: "var(--primary)", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>
                                        {user.role}
                                    </div>
                                </div>
                                <button onClick={handleLogout} className="btn btn-secondary btn-icon" title="Logout">
                                    <LogOut size={16} />
                                </button>
                            </div>
                        ) : (
                            <div style={{ display: "flex", gap: "0.75rem" }}>
                                <Link to="/login" className="btn btn-secondary btn-sm" style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                                    <LogIn size={15} /> Login
                                </Link>
                                <Link to="/register" className="btn btn-primary btn-sm">
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
