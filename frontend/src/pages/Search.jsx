import React, { useState, useEffect } from "react";
import { API_URL } from "../context/AuthContext";
import StudentCard from "../components/StudentCard";
import { Search as SearchIcon, Filter, AlertCircle, RefreshCw } from "lucide-react";

const Search = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Filter states
    const [search, setSearch] = useState("");
    const [skill, setSkill] = useState("");
    const [department, setDepartment] = useState("");
    const [placementStatus, setPlacementStatus] = useState("");
    const [minCgpa, setMinCgpa] = useState("");

    const fetchStudents = async () => {
        setLoading(true);
        setError("");
        try {
            const queryParams = new URLSearchParams();
            if (search) queryParams.append("search", search);
            if (skill) queryParams.append("skill", skill);
            if (department) queryParams.append("department", department);
            if (placementStatus) queryParams.append("placementStatus", placementStatus);
            if (minCgpa) queryParams.append("minCgpa", minCgpa);

            const res = await fetch(`${API_URL}/portfolios?${queryParams.toString()}`);
            if (res.ok) {
                const data = await res.json();
                setStudents(data.students || []);
            } else {
                setError("Failed to load student profiles.");
            }
        } catch (err) {
            console.error("Error fetching portfolios:", err);
            setError("Could not connect to server.");
        } finally {
            setLoading(false);
        }
    };

    // Debounce or trigger fetch on filter changes
    useEffect(() => {
        const handler = setTimeout(() => {
            fetchStudents();
        }, 300);

        return () => clearTimeout(handler);
    }, [search, skill, department, placementStatus, minCgpa]);

    const handleClearFilters = () => {
        setSearch("");
        setSkill("");
        setDepartment("");
        setPlacementStatus("");
        setMinCgpa("");
    };

    return (
        <div className="container section">
            <div style={{ marginBottom: "2.5rem" }}>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
                    Explore <span className="gradient-text">Talents</span>
                </h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem" }}>
                    Browse student portfolios, review skills and academic records, and search for potential recruits.
                </p>
            </div>

            {/* Filter controls */}
            <div className="glass-panel" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
                    {/* Name search */}
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="search-name">Search Name</label>
                        <div style={{ position: "relative" }}>
                            <input
                                id="search-name"
                                type="text"
                                className="form-input"
                                placeholder="e.g. John Doe"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ paddingLeft: "2.5rem" }}
                            />
                            <SearchIcon size={16} style={{ position: "absolute", left: "0.95rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                        </div>
                    </div>

                    {/* Skill search */}
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="search-skill">Search Skill</label>
                        <div style={{ position: "relative" }}>
                            <input
                                id="search-skill"
                                type="text"
                                className="form-input"
                                placeholder="e.g. React, Node"
                                value={skill}
                                onChange={(e) => setSkill(e.target.value)}
                                style={{ paddingLeft: "2.5rem" }}
                            />
                            <Filter size={16} style={{ position: "absolute", left: "0.95rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                        </div>
                    </div>

                    {/* Department filter */}
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="search-dept">Department</label>
                        <select
                            id="search-dept"
                            className="form-input"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            style={{ background: "var(--bg-dark)" }}
                        >
                            <option value="">All Departments</option>
                            <option value="Computer Science">Computer Science</option>
                            <option value="Electrical Engineering">Electrical Engineering</option>
                            <option value="Mechanical Engineering">Mechanical Engineering</option>
                            <option value="Civil Engineering">Civil Engineering</option>
                            <option value="Information Technology">Information Technology</option>
                        </select>
                    </div>

                    {/* Status filter */}
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="search-status">Status</label>
                        <select
                            id="search-status"
                            className="form-input"
                            value={placementStatus}
                            onChange={(e) => setPlacementStatus(e.target.value)}
                            style={{ background: "var(--bg-dark)" }}
                        >
                            <option value="">All Statuses</option>
                            <option value="Seeking Internship">Seeking Internship</option>
                            <option value="Placed">Placed</option>
                            <option value="Unplaced">Unplaced</option>
                        </select>
                    </div>

                    {/* CGPA filter */}
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" htmlFor="search-cgpa">Min CGPA</label>
                        <input
                            id="search-cgpa"
                            type="number"
                            className="form-input"
                            placeholder="e.g. 8.5"
                            step="0.1"
                            min="0"
                            max="10"
                            value={minCgpa}
                            onChange={(e) => setMinCgpa(e.target.value)}
                        />
                    </div>
                </div>

                {(search || skill || department || placementStatus || minCgpa) && (
                    <div style={{ marginTop: "1rem", display: "flex", justifyContent: "flex-end" }}>
                        <button onClick={handleClearFilters} className="btn btn-secondary btn-sm" style={{ display: "flex", gap: "0.3rem", alignItems: "center" }}>
                            <RefreshCw size={12} /> Clear Filters
                        </button>
                    </div>
                )}
            </div>

            {/* Error State */}
            {error && (
                <div className="flex-center" style={{ minHeight: "30vh", flexDirection: "column", gap: "1rem" }}>
                    <AlertCircle size={36} style={{ color: "var(--accent-red)" }} />
                    <p style={{ color: "var(--accent-red)", fontWeight: 500 }}>{error}</p>
                    <button onClick={fetchStudents} className="btn btn-secondary">Retry</button>
                </div>
            )}

            {/* Loading State */}
            {loading && (
                <div className="flex-center" style={{ minHeight: "40vh" }}>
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
            )}

            {/* Results Grid */}
            {!loading && !error && (
                <>
                    {students.length > 0 ? (
                        <div className="student-list-grid">
                            {students.map((student) => (
                                <StudentCard key={student._id} student={student} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state glass-panel">
                            <SearchIcon size={48} className="empty-state-icon" />
                            <h3>No Candidates Found</h3>
                            <p style={{ marginTop: "0.5rem" }}>
                                Try broadening your search or clearing your active filters.
                            </p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Search;
