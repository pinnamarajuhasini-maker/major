import React, { useState } from "react";
import { User, Mail, Award, BookOpen, Briefcase, Code, ExternalLink, Globe, X } from "lucide-react";

const Github = ({ size = 15, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const Linkedin = ({ size = 15, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const Twitter = ({ size = 15, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
);

const StudentCard = ({ student }) => {
    const [showModal, setShowModal] = useState(false);

    // Get initials for avatar
    const getInitials = (name) => {
        return name ? name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2) : "ST";
    };

    // Helper for rendering placement badge
    const renderStatusBadge = (status) => {
        switch (status) {
            case "Placed":
                return <span className="badge badge-placed">Placed</span>;
            case "Seeking Internship":
                return <span className="badge badge-seeking">Seeking Internship</span>;
            default:
                return <span className="badge badge-unplaced">Unplaced</span>;
        }
    };

    return (
        <>
            {/* Student Grid Card */}
            <div className="glass-panel student-card">
                <div className="student-card-header">
                    {student.avatar ? (
                        <img src={student.avatar} alt={student.name} className="student-avatar" />
                    ) : (
                        <div className="student-avatar">{getInitials(student.name)}</div>
                    )}
                    <div className="student-basic">
                        <h3 className="student-name">{student.name}</h3>
                        <p className="student-dept">{student.department}</p>
                    </div>
                </div>

                <div className="student-meta">
                    <div>CGPA: <strong style={{ color: "var(--text-primary)" }}>{student.cgpa}</strong></div>
                    <div>{renderStatusBadge(student.placementStatus)}</div>
                </div>

                <p className="student-bio">
                    {student.bio || "No biography provided yet."}
                </p>

                {student.skills && student.skills.length > 0 && (
                    <div className="student-skills-preview">
                        {student.skills.slice(0, 4).map((skill, idx) => (
                            <span key={idx} className="skill-tag">{skill.name}</span>
                        ))}
                        {student.skills.length > 4 && (
                            <span className="skill-tag" style={{ background: "rgba(99, 102, 241, 0.15)", borderColor: "rgba(99, 102, 241, 0.3)" }}>
                                +{student.skills.length - 4} more
                            </span>
                        )}
                    </div>
                )}

                <button 
                    onClick={() => setShowModal(true)} 
                    className="btn btn-secondary btn-sm" 
                    style={{ width: "100%", marginTop: "auto", display: "flex", gap: "0.4rem" }}
                >
                    <User size={15} /> View Portfolio
                </button>
            </div>

            {/* Public Portfolio Overlay Modal */}
            {showModal && (
                <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(2, 6, 23, 0.85)",
                    backdropFilter: "blur(8px)",
                    zIndex: 1000,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "2rem"
                }}>
                    <div className="glass-card" style={{
                        maxWidth: "850px",
                        width: "100%",
                        maxHeight: "90vh",
                        overflowY: "auto",
                        position: "relative",
                        animation: "slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards"
                    }}>
                        {/* Close button */}
                        <button 
                            onClick={() => setShowModal(false)}
                            className="remove-btn"
                            style={{ top: "1.5rem", right: "1.5rem" }}
                        >
                            <X size={24} style={{ color: "var(--text-secondary)" }} />
                        </button>

                        <style>{`
                            @keyframes slideUp {
                                from { transform: translateY(40px); opacity: 0; }
                                to { transform: translateY(0); opacity: 1; }
                            }
                        `}</style>

                        {/* Modal Header */}
                        <div style={{ display: "flex", gap: "2rem", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
                            {student.avatar ? (
                                <img src={student.avatar} alt={student.name} style={{ width: "90px", height: "90px", borderRadius: "50%", border: "3px solid var(--primary)", objectFit: "cover" }} />
                            ) : (
                                <div className="student-avatar" style={{ width: "90px", height: "90px", fontSize: "2.2rem" }}>
                                    {getInitials(student.name)}
                                </div>
                            )}

                            <div>
                                <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
                                    <h2 style={{ fontSize: "2rem" }}>{student.name}</h2>
                                    {renderStatusBadge(student.placementStatus)}
                                </div>
                                <p style={{ color: "var(--primary)", fontWeight: 500, fontSize: "1.1rem" }}>{student.department}</p>
                                <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                                    CGPA Reference: <strong>{student.cgpa} / 10</strong>
                                </p>
                            </div>
                        </div>

                        {/* Bio Section */}
                        <div style={{ marginBottom: "2rem" }}>
                            <p style={{ fontSize: "1.05rem", lineHeight: 1.7, color: "var(--text-primary)" }}>
                                {student.bio || "Student has not updated their bio."}
                            </p>
                        </div>

                        {/* Social Links Row */}
                        {student.socialLinks && (
                            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", padding: "1rem 0" }}>
                                <a href={`mailto:${student.email}`} className="btn btn-secondary btn-sm" style={{ display: "flex", gap: "0.4rem" }}>
                                    <Mail size={15} /> Email Candidate
                                </a>
                                {student.socialLinks.linkedin && (
                                    <a href={student.socialLinks.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ display: "flex", gap: "0.4rem" }}>
                                        <Linkedin size={15} style={{ color: "#0a66c2" }} /> LinkedIn
                                    </a>
                                )}
                                {student.socialLinks.github && (
                                    <a href={student.socialLinks.github} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ display: "flex", gap: "0.4rem" }}>
                                        <Github size={15} /> GitHub
                                    </a>
                                )}
                                {student.socialLinks.website && (
                                    <a href={student.socialLinks.website} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ display: "flex", gap: "0.4rem" }}>
                                        <Globe size={15} style={{ color: "var(--secondary)" }} /> Website
                                    </a>
                                )}
                                {student.socialLinks.twitter && (
                                    <a href={student.socialLinks.twitter} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ display: "flex", gap: "0.4rem" }}>
                                        <Twitter size={15} style={{ color: "#1da1f2" }} /> Twitter
                                    </a>
                                )}
                            </div>
                        )}

                        {/* Detail Layout */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem", flexWrap: "wrap" }}>
                            {/* Left Column: Skills & Education */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
                                {/* Skills */}
                                <div>
                                    <h3 style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "1rem", fontSize: "1.25rem" }}>
                                        <Code size={18} style={{ color: "var(--primary)" }} /> Skills & Expertises
                                    </h3>
                                    {student.skills && student.skills.length > 0 ? (
                                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                            {student.skills.map((skill, idx) => (
                                                <div key={idx} style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)", padding: "0.5rem 1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                                    <span style={{ fontWeight: 500 }}>{skill.name}</span>
                                                    <span style={{ fontSize: "0.75rem", padding: "0.15rem 0.5rem", background: "rgba(99, 102, 241, 0.15)", color: "var(--primary)", border: "1px solid var(--border-hover)", borderRadius: "50px", fontWeight: 600 }}>
                                                        {skill.level}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No skills listed yet.</p>
                                    )}
                                </div>

                                {/* Education */}
                                <div>
                                    <h3 style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "1rem", fontSize: "1.25rem" }}>
                                        <BookOpen size={18} style={{ color: "var(--primary)" }} /> Education
                                    </h3>
                                    {student.education && student.education.length > 0 ? (
                                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                            {student.education.map((edu, idx) => (
                                                <div key={idx} style={{ borderLeft: "2px solid var(--primary)", paddingLeft: "1rem" }}>
                                                    <h4 style={{ fontWeight: 600, fontSize: "1rem" }}>{edu.degree}</h4>
                                                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", margin: "0.15rem 0" }}>{edu.institution}</p>
                                                    <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{edu.startYear} - {edu.endYear}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No education details added.</p>
                                    )}
                                </div>
                            </div>

                            {/* Right Column: Projects & Experience */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
                                {/* Experience */}
                                <div>
                                    <h3 style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "1rem", fontSize: "1.25rem" }}>
                                        <Briefcase size={18} style={{ color: "var(--secondary)" }} /> Work Experience
                                    </h3>
                                    {student.experience && student.experience.length > 0 ? (
                                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                            {student.experience.map((exp, idx) => (
                                                <div key={idx} style={{ borderLeft: "2px solid var(--secondary)", paddingLeft: "1rem" }}>
                                                    <h4 style={{ fontWeight: 600, fontSize: "1rem" }}>{exp.role}</h4>
                                                    <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", margin: "0.15rem 0" }}>{exp.company}</p>
                                                    <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.4rem" }}>{exp.startDate} - {exp.endDate}</p>
                                                    {exp.description && <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>{exp.description}</p>}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No professional experience listed.</p>
                                    )}
                                </div>

                                {/* Projects */}
                                <div>
                                    <h3 style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "1rem", fontSize: "1.25rem" }}>
                                        <Award size={18} style={{ color: "var(--secondary)" }} /> Key Projects
                                    </h3>
                                    {student.projects && student.projects.length > 0 ? (
                                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                            {student.projects.map((proj, idx) => (
                                                <div key={idx} className="glass-panel" style={{ padding: "1rem", borderRadius: "var(--radius-sm)" }}>
                                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }}>
                                                        <h4 style={{ fontWeight: 600, fontSize: "0.95rem" }}>{proj.title}</h4>
                                                        <div style={{ display: "flex", gap: "0.5rem" }}>
                                                            {proj.url && <a href={proj.url} target="_blank" rel="noreferrer" style={{ color: "var(--secondary)" }} title="Live Demo"><ExternalLink size={14} /></a>}
                                                            {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" style={{ color: "var(--text-secondary)" }} title="GitHub Repo"><Github size={14} /></a>}
                                                        </div>
                                                    </div>
                                                    <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.6rem" }}>{proj.description}</p>
                                                    {proj.technologies && proj.technologies.length > 0 && (
                                                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                                                            {proj.technologies.map((t, i) => (
                                                                <span key={i} className="skill-tag" style={{ fontSize: "0.7rem", padding: "0.15rem 0.35rem" }}>{t}</span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No projects showcases listed.</p>
                                    )}
                                </div>

                                {/* Certifications */}
                                {student.certificates && student.certificates.length > 0 && (
                                    <div>
                                        <h3 style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "1rem", fontSize: "1.25rem" }}>
                                            <Award size={18} style={{ color: "var(--primary)" }} /> Certifications
                                        </h3>
                                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                            {student.certificates.map((cert, idx) => (
                                                <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem 1rem", background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)" }}>
                                                    <div>
                                                        <h4 style={{ fontWeight: 600, fontSize: "0.9rem" }}>{cert.title}</h4>
                                                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{cert.issuer} • {cert.issueDate}</p>
                                                    </div>
                                                    {cert.url && (
                                                        <a href={cert.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-icon" style={{ padding: "0.3rem" }}>
                                                            <ExternalLink size={12} />
                                                        </a>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default StudentCard;
