import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../context/AuthContext";
import { TrendingUp, Users, CheckCircle, Briefcase, GraduationCap, ChevronRight, Award } from "lucide-react";

const Home = () => {
    const [stats, setStats] = useState(null);
    const [deptStats, setDeptStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch(`${API_URL}/stats`);
                if (res.ok) {
                    const data = await res.json();
                    setStats(data.stats);
                    setDeptStats(data.departmentStats);
                }
            } catch (err) {
                console.error("Error fetching statistics:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: "70vh" }}>
                <div style={{
                    width: "40px",
                    height: "40px",
                    border: "3px solid rgba(99, 102, 241, 0.1)",
                    borderTopColor: "var(--primary)",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite"
                }}></div>
                <style>{`
                    @keyframes spin { to { transform: rotate(360deg); } }
                `}</style>
            </div>
        );
    }

    return (
        <div className="container section">
            {/* Hero Grid */}
            <div className="hero-grid">
                <div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.4rem 0.8rem", background: "rgba(99, 102, 241, 0.08)", border: "1px solid rgba(99, 102, 241, 0.2)", borderRadius: "50px", marginBottom: "1.5rem", fontSize: "0.85rem", fontWeight: 600 }}>
                        <Award size={14} style={{ color: "var(--primary)" }} />
                        <span>MERN Stack Internship Project</span>
                    </div>
                    <h1 className="hero-title">
                        Empowering Student Portfolios, <span className="gradient-text">Catalyzing Placements.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Build your public developer profile, showcase projects, and connect directly with placement opportunities. A professional career pipeline system.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/search" className="btn btn-primary" style={{ display: "flex", gap: "0.4rem" }}>
                            Browse Talents <ChevronRight size={18} />
                        </Link>
                        <Link to="/dashboard" className="btn btn-secondary">
                            My Workspace
                        </Link>
                    </div>
                </div>

                <div className="glass-card floating-icon" style={{ display: "flex", flexDirection: "column", gap: "1.5rem", padding: "2.5rem" }}>
                    <GraduationCap size={48} style={{ color: "var(--primary)", alignSelf: "center", marginBottom: "0.5rem" }} />
                    <h3 style={{ textAlign: "center", fontSize: "1.3rem" }}>Start Building Your Legacy</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", textAlign: "center", lineHeight: 1.5 }}>
                        An all-in-one placement portal featuring resume builders, recruiters search, and direct job applications.
                    </p>
                    <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", textAlign: "center" }}>
                        <div>
                            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--secondary)" }}>
                                {stats?.totalStudents || 0}
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Candidates</div>
                        </div>
                        <div>
                            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--primary)" }}>
                                {stats?.totalJobs || 0}
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Openings</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Overall Placement Statistics Grid */}
            <div style={{ marginTop: "4rem" }}>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>Live Placement Insights</h2>
                <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>Aggregated indicators updated in real-time as students update profiles.</p>

                <div className="stats-grid">
                    <div className="glass-panel stat-card">
                        <div className="stat-icon">
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <div className="stat-value">{stats?.placementRate || 0}%</div>
                            <div className="stat-label">Placement Rate</div>
                        </div>
                    </div>

                    <div className="glass-panel stat-card">
                        <div className="stat-icon">
                            <Users size={24} />
                        </div>
                        <div>
                            <div className="stat-value">{stats?.totalStudents || 0}</div>
                            <div className="stat-label">Registered Students</div>
                        </div>
                    </div>

                    <div className="glass-panel stat-card">
                        <div className="stat-icon">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <div className="stat-value">{stats?.placedStudents || 0}</div>
                            <div className="stat-label">Students Hired</div>
                        </div>
                    </div>

                    <div className="glass-panel stat-card">
                        <div className="stat-icon">
                            <Briefcase size={24} />
                        </div>
                        <div>
                            <div className="stat-value">{stats?.seekingInternship || 0}</div>
                            <div className="stat-label">Seeking Opportunities</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Department Breakdown progress bars */}
            <div className="dept-stats-panel">
                <h2 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>Department Rankings</h2>
                <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>Comparative analysis of current student placement ratios across technical branches.</p>

                <div className="dept-grid">
                    {deptStats.map((dept, idx) => (
                        <div key={idx} className="glass-panel dept-bar-card">
                            <div className="dept-header">
                                <span className="dept-name">{dept.name}</span>
                                <span className="dept-percentage">{dept.rate}% Placed</span>
                            </div>
                            <div className="progress-track">
                                <div 
                                    className="progress-bar" 
                                    style={{ width: `${dept.rate}%` }}
                                ></div>
                            </div>
                            <div className="dept-info">
                                <span>{dept.placed} Hired</span>
                                <span>{dept.total} Total Students</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
