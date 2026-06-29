import React, { useState, useEffect } from "react";
import { useAuth, API_URL } from "../context/AuthContext";
import { Briefcase, MapPin, DollarSign, ListChecks, CheckCircle, AlertCircle, Send, LogIn } from "lucide-react";
import { Link } from "react-router-dom";

const Jobs = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [activeJob, setActiveJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applyLoading, setApplyLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const fetchJobs = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`${API_URL}/jobs`);
            if (res.ok) {
                const data = await res.json();
                setJobs(data.jobs || []);
                if (data.jobs && data.jobs.length > 0) {
                    setActiveJob(data.jobs[0]);
                }
            } else {
                setError("Failed to fetch job openings.");
            }
        } catch (err) {
            console.error("Error fetching jobs:", err);
            setError("Could not load jobs from server.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleApply = async (jobId) => {
        if (!user) return;
        setApplyLoading(true);
        setError("");
        setSuccessMessage("");

        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${API_URL}/jobs/${jobId}/apply`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });

            const data = await res.json();
            if (res.ok) {
                setSuccessMessage("Application submitted successfully!");
                // Refresh jobs list to show updated applicant count / state
                await fetchJobs();
                // Update active job representation
                const updated = data.job;
                // If backend does not fully populate applicants in return, we re-find in fresh list
                setJobs(prevJobs => {
                    const newJobs = prevJobs.map(j => j._id === jobId ? { ...j, applicants: [...j.applicants, user._id] } : j);
                    const freshActive = newJobs.find(j => j._id === jobId);
                    if (freshActive) setActiveJob(freshActive);
                    return newJobs;
                });
            } else {
                setError(data.error || "Failed to submit application.");
            }
        } catch (err) {
            console.error("Error applying to job:", err);
            setError("Server communication error.");
        } finally {
            setApplyLoading(false);
        }
    };

    // Helper to check if student already applied
    const hasApplied = (job) => {
        if (!user || !job || !job.applicants) return false;
        // The applicant ids might be populated objects or ID strings
        return job.applicants.some(applicant => {
            const id = applicant._id || applicant;
            return id.toString() === user._id.toString();
        });
    };

    return (
        <div className="container section">
            <div style={{ marginBottom: "2.5rem" }}>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
                    Job <span className="gradient-text">Board</span>
                </h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem" }}>
                    Apply for internships and full-time opportunities posted directly by our partner recruiters.
                </p>
            </div>

            {loading ? (
                <div className="flex-center" style={{ minHeight: "40vh" }}>
                    <div style={{
                        width: "40px",
                        height: "40px",
                        border: "3px solid rgba(99, 102, 241, 0.1)",
                        borderTopColor: "var(--primary)",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite"
                    }}></div>
                </div>
            ) : error && jobs.length === 0 ? (
                <div className="flex-center" style={{ minHeight: "35vh", flexDirection: "column", gap: "1rem" }}>
                    <AlertCircle size={36} style={{ color: "var(--accent-red)" }} />
                    <p style={{ color: "var(--accent-red)", fontWeight: 500 }}>{error}</p>
                    <button onClick={fetchJobs} className="btn btn-secondary">Retry</button>
                </div>
            ) : jobs.length === 0 ? (
                <div className="empty-state glass-panel">
                    <Briefcase size={48} className="empty-state-icon" />
                    <h3>No Job Openings</h3>
                    <p style={{ marginTop: "0.5rem" }}>There are no openings listed at this time. Please check back later.</p>
                </div>
            ) : (
                <div className="jobs-layout">
                    {/* Left Column: Job Cards List */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {jobs.map((job) => {
                            const active = activeJob?._id === job._id;
                            const applied = hasApplied(job);
                            return (
                                <div
                                    key={job._id}
                                    className={`glass-panel job-card ${active ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveJob(job);
                                        setError("");
                                        setSuccessMessage("");
                                    }}
                                >
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                                        <div>
                                            <h3 className="job-title">{job.title}</h3>
                                            <div className="job-company">{job.company}</div>
                                        </div>
                                        {applied && (
                                            <span className="badge badge-placed" style={{ display: "inline-flex", gap: "0.25rem", alignItems: "center" }}>
                                                <CheckCircle size={10} /> Applied
                                            </span>
                                        )}
                                    </div>

                                    <div className="job-details-meta" style={{ marginTop: "0.5rem", marginBottom: 0 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                                            <MapPin size={14} /> {job.location}
                                        </div>
                                        <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                                            <DollarSign size={14} /> {job.salary}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right Column: Sticky details panel */}
                    <div>
                        {activeJob && (
                            <div className="glass-card job-details-panel">
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1.5rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "1.5rem", marginBottom: "1.5rem" }}>
                                    <div>
                                        <h2 style={{ fontSize: "1.6rem" }}>{activeJob.title}</h2>
                                        <div style={{ fontSize: "1.1rem", color: "var(--secondary)", fontWeight: 500, marginTop: "0.25rem" }}>
                                            {activeJob.company}
                                        </div>
                                        <div className="job-details-meta" style={{ marginTop: "1rem", marginBottom: 0 }}>
                                            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><MapPin size={16} /> {activeJob.location}</span>
                                            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><DollarSign size={16} /> {activeJob.salary}</span>
                                        </div>
                                    </div>
                                </div>

                                {successMessage && (
                                    <div style={{
                                        background: "rgba(34, 197, 94, 0.1)",
                                        border: "1px solid rgba(34, 197, 94, 0.3)",
                                        color: "#4ade80",
                                        padding: "0.75rem 1rem",
                                        borderRadius: "var(--radius-sm)",
                                        fontSize: "0.9rem",
                                        marginBottom: "1.5rem",
                                        textAlign: "center"
                                    }}>
                                        {successMessage}
                                    </div>
                                )}

                                {error && (
                                    <div style={{
                                        background: "rgba(239, 68, 68, 0.1)",
                                        border: "1px solid rgba(239, 68, 68, 0.3)",
                                        color: "#ef4444",
                                        padding: "0.75rem 1rem",
                                        borderRadius: "var(--radius-sm)",
                                        fontSize: "0.9rem",
                                        marginBottom: "1.5rem",
                                        textAlign: "center"
                                    }}>
                                        {error}
                                    </div>
                                )}

                                <h3 className="job-section-title">Job Description</h3>
                                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                                    {activeJob.description || "No description provided."}
                                </p>

                                {activeJob.requirements && activeJob.requirements.length > 0 && (
                                    <>
                                        <h3 className="job-section-title">Requirements</h3>
                                        <ul className="job-reqs-list" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                            {activeJob.requirements.map((req, idx) => (
                                                <li key={idx} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                                                    <ListChecks size={16} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "0.25rem" }} />
                                                    <span>{req}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                )}

                                <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem", marginTop: "2rem" }}>
                                    {user ? (
                                        user.role === "student" ? (
                                            hasApplied(activeJob) ? (
                                                <button className="btn btn-secondary" style={{ width: "100%", gap: "0.5rem" }} disabled>
                                                    <CheckCircle size={18} style={{ color: "var(--accent-green)" }} /> Already Applied
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleApply(activeJob._id)}
                                                    className="btn btn-primary"
                                                    style={{ width: "100%", gap: "0.5rem" }}
                                                    disabled={applyLoading}
                                                >
                                                    <Send size={18} /> {applyLoading ? "Submitting..." : "Apply for Job"}
                                                </button>
                                            )
                                        ) : (
                                            <div style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                                                Admin profiles cannot apply for job openings.
                                            </div>
                                        )
                                    ) : (
                                        <Link to="/login" className="btn btn-primary" style={{ width: "100%", gap: "0.5rem" }}>
                                            <LogIn size={18} /> Sign In to Apply
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default Jobs;
