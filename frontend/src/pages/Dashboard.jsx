import React, { useState, useEffect } from "react";
import { useAuth, API_URL } from "../context/AuthContext";
import { 
    User, Code, GraduationCap, Briefcase, Award, Send, 
    Trash2, Plus, X, PieChart, Users, CheckCircle, 
    TrendingUp, PlusCircle, AlertCircle, ExternalLink, ShieldAlert
} from "lucide-react";

const Dashboard = () => {
    const { user, updateProfile } = useAuth();
    
    // Determine user role
    const isAdmin = user?.role === "admin";

    return isAdmin ? <AdminDashboard /> : <StudentDashboard />;
};

/* ==========================================
   STUDENT DASHBOARD COMPONENT
   ========================================== */
const StudentDashboard = () => {
    const { user, updateProfile } = useAuth();
    const [activeTab, setActiveTab] = useState("overview");
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [appliedJobs, setAppliedJobs] = useState([]);

    // Profile form states (initialized from user)
    const [name, setName] = useState(user?.name || "");
    const [email, setEmail] = useState(user?.email || "");
    const [department, setDepartment] = useState(user?.department || "Computer Science");
    const [cgpa, setCgpa] = useState(user?.cgpa || "");
    const [bio, setBio] = useState(user?.bio || "");
    const [avatar, setAvatar] = useState(user?.avatar || "");
    const [placementStatus, setPlacementStatus] = useState(user?.placementStatus || "Seeking Internship");
    
    // Social Links
    const [github, setGithub] = useState(user?.socialLinks?.github || "");
    const [linkedin, setLinkedin] = useState(user?.socialLinks?.linkedin || "");
    const [twitter, setTwitter] = useState(user?.socialLinks?.twitter || "");
    const [website, setWebsite] = useState(user?.socialLinks?.website || "");

    // Arrays
    const [skills, setSkills] = useState(user?.skills || []);
    const [projects, setProjects] = useState(user?.projects || []);
    const [education, setEducation] = useState(user?.education || []);
    const [experience, setExperience] = useState(user?.experience || []);
    const [certificates, setCertificates] = useState(user?.certificates || []);

    // Temp form states for array additions
    const [newSkill, setNewSkill] = useState({ name: "", level: "Intermediate" });
    const [newProject, setNewProject] = useState({ title: "", description: "", url: "", github: "", technologies: "" });
    const [newEdu, setNewEdu] = useState({ institution: "", degree: "", startYear: "", endYear: "" });
    const [newExp, setNewExp] = useState({ company: "", role: "", startDate: "", endDate: "", description: "" });
    const [newCert, setNewCert] = useState({ title: "", issuer: "", issueDate: "", url: "" });

    // Fetch jobs to filter applied ones
    useEffect(() => {
        const fetchAppliedJobs = async () => {
            try {
                const res = await fetch(`${API_URL}/jobs`);
                if (res.ok) {
                    const data = await res.json();
                    const filtered = data.jobs.filter(job => 
                        job.applicants.some(a => (a._id || a).toString() === user._id.toString())
                    );
                    setAppliedJobs(filtered);
                }
            } catch (err) {
                console.error("Error fetching applied jobs:", err);
            }
        };
        fetchAppliedJobs();
    }, [user._id]);

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMsg("");
        setErrorMsg("");

        try {
            const updated = await updateProfile({
                name,
                email,
                department,
                cgpa: Number(cgpa),
                bio,
                avatar,
                placementStatus,
                skills,
                projects,
                education,
                experience,
                certificates,
                socialLinks: { github, linkedin, twitter, website }
            });
            setSuccessMsg("Profile saved successfully!");
        } catch (err) {
            setErrorMsg(err.message || "Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    // Arrays manipulation helpers
    const addSkill = () => {
        if (!newSkill.name.trim()) return;
        setSkills([...skills, newSkill]);
        setNewSkill({ name: "", level: "Intermediate" });
    };

    const removeSkill = (index) => {
        setSkills(skills.filter((_, idx) => idx !== index));
    };

    const addProject = () => {
        if (!newProject.title.trim()) return;
        const techs = newProject.technologies
            ? newProject.technologies.split(",").map(t => t.trim()).filter(Boolean)
            : [];
        setProjects([...projects, { ...newProject, technologies: techs }]);
        setNewProject({ title: "", description: "", url: "", github: "", technologies: "" });
    };

    const removeProject = (index) => {
        setProjects(projects.filter((_, idx) => idx !== index));
    };

    const addEdu = () => {
        if (!newEdu.institution.trim() || !newEdu.degree.trim()) return;
        setEducation([...education, newEdu]);
        setNewEdu({ institution: "", degree: "", startYear: "", endYear: "" });
    };

    const removeEdu = (index) => {
        setEducation(education.filter((_, idx) => idx !== index));
    };

    const addExp = () => {
        if (!newExp.company.trim() || !newExp.role.trim()) return;
        setExperience([...experience, newExp]);
        setNewExp({ company: "", role: "", startDate: "", endDate: "", description: "" });
    };

    const removeExp = (index) => {
        setExperience(experience.filter((_, idx) => idx !== index));
    };

    const addCert = () => {
        if (!newCert.title.trim() || !newCert.issuer.trim()) return;
        setCertificates([...certificates, newCert]);
        setNewCert({ title: "", issuer: "", issueDate: "", url: "" });
    };

    const removeCert = (index) => {
        setCertificates(certificates.filter((_, idx) => idx !== index));
    };

    return (
        <div className="container section">
            <div style={{ marginBottom: "2.5rem" }}>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
                    Student <span className="gradient-text">Workspace</span>
                </h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem" }}>
                    Complete your profile, specify your technical skills, and manage your placement statuses.
                </p>
            </div>

            <div className="dashboard-grid">
                {/* Left Sidebar Tabs */}
                <div className="glass-panel edit-tabs" style={{ padding: "1.25rem" }}>
                    <button 
                        className={`edit-tab-btn ${activeTab === "overview" ? "active" : ""}`}
                        onClick={() => setActiveTab("overview")}
                    >
                        <User size={16} style={{ marginRight: "0.5rem", display: "inline" }} /> Profile Overview
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "skills" ? "active" : ""}`}
                        onClick={() => setActiveTab("skills")}
                    >
                        <Code size={16} style={{ marginRight: "0.5rem", display: "inline" }} /> Skills & Projects
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "edu_exp" ? "active" : ""}`}
                        onClick={() => setActiveTab("edu_exp")}
                    >
                        <GraduationCap size={16} style={{ marginRight: "0.5rem", display: "inline" }} /> Education & Internships
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "certs" ? "active" : ""}`}
                        onClick={() => setActiveTab("certs")}
                    >
                        <Award size={16} style={{ marginRight: "0.5rem", display: "inline" }} /> Certifications
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "applications" ? "active" : ""}`}
                        onClick={() => setActiveTab("applications")}
                    >
                        <Briefcase size={16} style={{ marginRight: "0.5rem", display: "inline" }} /> My Applications ({appliedJobs.length})
                    </button>

                    <div style={{ borderTop: "1px solid var(--border-color)", marginTop: "1.5rem", paddingTop: "1.5rem" }}>
                        <button onClick={handleSaveProfile} className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
                            {loading ? "Saving..." : "Save Workspace"}
                        </button>
                        {successMsg && <div style={{ color: "var(--accent-green)", fontSize: "0.85rem", marginTop: "0.75rem", textAlign: "center" }}>{successMsg}</div>}
                        {errorMsg && <div style={{ color: "var(--accent-red)", fontSize: "0.85rem", marginTop: "0.75rem", textAlign: "center" }}>{errorMsg}</div>}
                    </div>
                </div>

                {/* Right Form Panels */}
                <div className="glass-card dashboard-editor-card">
                    {activeTab === "overview" && (
                        <div>
                            <div className="editor-header">
                                <h2>Profile Overview</h2>
                                <p className="editor-section-desc">Manage your basic demographic, academic record, and avatar.</p>
                            </div>

                            <form onSubmit={(e) => e.preventDefault()}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-input" value={email} disabled style={{ opacity: 0.6 }} />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Department</label>
                                        <select className="form-input" value={department} onChange={(e) => setDepartment(e.target.value)} style={{ background: "var(--bg-dark)" }}>
                                            <option value="Computer Science">Computer Science</option>
                                            <option value="Electrical Engineering">Electrical Engineering</option>
                                            <option value="Mechanical Engineering">Mechanical Engineering</option>
                                            <option value="Civil Engineering">Civil Engineering</option>
                                            <option value="Information Technology">Information Technology</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Placement Status</label>
                                        <select className="form-input" value={placementStatus} onChange={(e) => setPlacementStatus(e.target.value)} style={{ background: "var(--bg-dark)" }}>
                                            <option value="Seeking Internship">Seeking Internship</option>
                                            <option value="Placed">Placed</option>
                                            <option value="Unplaced">Unplaced</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Current CGPA</label>
                                        <input type="number" step="0.01" className="form-input" value={cgpa} onChange={(e) => setCgpa(e.target.value)} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Avatar Image URL</label>
                                        <input type="text" className="form-input" placeholder="https://example.com/avatar.jpg" value={avatar} onChange={(e) => setAvatar(e.target.value)} />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Professional Biography</label>
                                    <textarea className="form-input" placeholder="Write a short summary about your professional goals, experiences, and technical interests..." value={bio} onChange={(e) => setBio(e.target.value)} rows="4" />
                                </div>

                                <h3 style={{ fontSize: "1.1rem", margin: "1.5rem 0 0.75rem 0", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
                                    Social Portals
                                </h3>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">GitHub Link</label>
                                        <input type="text" className="form-input" placeholder="https://github.com/..." value={github} onChange={(e) => setGithub(e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">LinkedIn Link</label>
                                        <input type="text" className="form-input" placeholder="https://linkedin.com/in/..." value={linkedin} onChange={(e) => setLinkedin(e.target.value)} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Twitter/X Link</label>
                                        <input type="text" className="form-input" placeholder="https://twitter.com/..." value={twitter} onChange={(e) => setTwitter(e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Personal Website</label>
                                        <input type="text" className="form-input" placeholder="https://..." value={website} onChange={(e) => setWebsite(e.target.value)} />
                                    </div>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === "skills" && (
                        <div>
                            <div className="editor-header">
                                <h2>Skills & Projects</h2>
                                <p className="editor-section-desc">Showcase your technical stack expertise and academic projects.</p>
                            </div>

                            {/* Skills Section */}
                            <div style={{ marginBottom: "2.5rem" }}>
                                <h3 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Technical Skills</h3>
                                
                                <div className="student-skills-preview" style={{ marginBottom: "1.5rem" }}>
                                    {skills.map((s, idx) => (
                                        <span key={idx} className="skill-tag" style={{ display: "inline-flex", gap: "0.5rem", alignItems: "center", padding: "0.3rem 0.6rem" }}>
                                            {s.name} ({s.level})
                                            <button onClick={() => removeSkill(idx)} style={{ background: "none", border: "none", color: "var(--accent-red)", cursor: "pointer", display: "inline-flex", alignItems: "center" }}>
                                                <X size={12} />
                                            </button>
                                        </span>
                                    ))}
                                    {skills.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No skills added yet.</p>}
                                </div>

                                <div className="glass-panel" style={{ padding: "1rem", display: "flex", gap: "1rem", alignItems: "flex-end" }}>
                                    <div style={{ flex: 1 }}>
                                        <label className="form-label">Skill Name</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. React.js" 
                                            value={newSkill.name} 
                                            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} 
                                        />
                                    </div>
                                    <div style={{ width: "150px" }}>
                                        <label className="form-label">Level</label>
                                        <select 
                                            className="form-input" 
                                            value={newSkill.level} 
                                            onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
                                            style={{ background: "var(--bg-dark)" }}
                                        >
                                            <option value="Beginner">Beginner</option>
                                            <option value="Intermediate">Intermediate</option>
                                            <option value="Advanced">Advanced</option>
                                            <option value="Expert">Expert</option>
                                        </select>
                                    </div>
                                    <button type="button" onClick={addSkill} className="btn btn-secondary" style={{ padding: "0.75rem 1rem" }}>
                                        <Plus size={16} /> Add
                                    </button>
                                </div>
                            </div>

                            {/* Projects Section */}
                            <div>
                                <h3 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Projects</h3>

                                <div style={{ marginBottom: "1.5rem" }}>
                                    {projects.map((proj, idx) => (
                                        <div key={idx} className="dynamic-item-card">
                                            <button onClick={() => removeProject(idx)} className="remove-btn">
                                                <Trash2 size={16} />
                                            </button>
                                            <h4 style={{ fontSize: "1.1rem" }}>{proj.title}</h4>
                                            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.25rem", marginBottom: "0.75rem" }}>
                                                {proj.description || "No description."}
                                            </p>
                                            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
                                                {proj.technologies && proj.technologies.map((t, tIdx) => (
                                                    <span key={tIdx} className="skill-tag" style={{ fontSize: "0.7rem", background: "rgba(99, 102, 241, 0.08)" }}>{t}</span>
                                                ))}
                                            </div>
                                            <div style={{ display: "flex", gap: "1rem", fontSize: "0.8rem", color: "var(--primary)" }}>
                                                {proj.url && <a href={proj.url} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.2rem" }}><ExternalLink size={12} /> Live Link</a>}
                                                {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.2rem" }}><ExternalLink size={12} /> GitHub</a>}
                                            </div>
                                        </div>
                                    ))}
                                    {projects.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No projects listed yet.</p>}
                                </div>

                                <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                    <div className="form-row">
                                        <div>
                                            <label className="form-label">Project Title</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. E-Commerce Engine" 
                                                value={newProject.title} 
                                                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} 
                                            />
                                        </div>
                                        <div>
                                            <label className="form-label">Technologies (comma-separated)</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. React, Express, MongoDB" 
                                                value={newProject.technologies} 
                                                onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })} 
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div>
                                            <label className="form-label">Project URL</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="https://..." 
                                                value={newProject.url} 
                                                onChange={(e) => setNewProject({ ...newProject, url: e.target.value })} 
                                            />
                                        </div>
                                        <div>
                                            <label className="form-label">GitHub URL</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="https://github.com/..." 
                                                value={newProject.github} 
                                                onChange={(e) => setNewProject({ ...newProject, github: e.target.value })} 
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="form-label">Description</label>
                                        <textarea 
                                            className="form-input" 
                                            placeholder="Write a brief overview of what this project does and the technology stack utilized..." 
                                            value={newProject.description} 
                                            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                                            rows="2" 
                                        />
                                    </div>
                                    <button type="button" onClick={addProject} className="btn btn-secondary" style={{ alignSelf: "flex-end" }}>
                                        <Plus size={16} /> Add Project
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "edu_exp" && (
                        <div>
                            <div className="editor-header">
                                <h2>Education & Experience</h2>
                                <p className="editor-section-desc">List your educational achievements and industry internship background.</p>
                            </div>

                            {/* Education Section */}
                            <div style={{ marginBottom: "2.5rem" }}>
                                <h3 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Academic Qualifications</h3>
                                
                                <div style={{ marginBottom: "1.5rem" }}>
                                    {education.map((edu, idx) => (
                                        <div key={idx} className="dynamic-item-card">
                                            <button onClick={() => removeEdu(idx)} className="remove-btn">
                                                <Trash2 size={16} />
                                            </button>
                                            <h4 style={{ fontSize: "1.1rem" }}>{edu.degree}</h4>
                                            <div style={{ color: "var(--secondary)", fontWeight: 500, fontSize: "0.9rem" }}>{edu.institution}</div>
                                            <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                                                Year: {edu.startYear} - {edu.endYear || "Present"}
                                            </div>
                                        </div>
                                    ))}
                                    {education.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No education credentials added yet.</p>}
                                </div>

                                <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                    <div className="form-row">
                                        <div>
                                            <label className="form-label">Degree/Standard</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. Bachelor of Technology in CS" 
                                                value={newEdu.degree} 
                                                onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })} 
                                            />
                                        </div>
                                        <div>
                                            <label className="form-label">Institution/School</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. State Engineering College" 
                                                value={newEdu.institution} 
                                                onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })} 
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div>
                                            <label className="form-label">Start Year</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. 2022" 
                                                value={newEdu.startYear} 
                                                onChange={(e) => setNewEdu({ ...newEdu, startYear: e.target.value })} 
                                            />
                                        </div>
                                        <div>
                                            <label className="form-label">End Year (or Expected)</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. 2026" 
                                                value={newEdu.endYear} 
                                                onChange={(e) => setNewEdu({ ...newEdu, endYear: e.target.value })} 
                                            />
                                        </div>
                                    </div>
                                    <button type="button" onClick={addEdu} className="btn btn-secondary" style={{ alignSelf: "flex-end" }}>
                                        <Plus size={16} /> Add Education
                                    </button>
                                </div>
                            </div>

                            {/* Experience Section */}
                            <div>
                                <h3 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Internships & Job Experience</h3>

                                <div style={{ marginBottom: "1.5rem" }}>
                                    {experience.map((exp, idx) => (
                                        <div key={idx} className="dynamic-item-card">
                                            <button onClick={() => removeExp(idx)} className="remove-btn">
                                                <Trash2 size={16} />
                                            </button>
                                            <h4 style={{ fontSize: "1.1rem" }}>{exp.role}</h4>
                                            <div style={{ color: "var(--secondary)", fontWeight: 500, fontSize: "0.9rem" }}>{exp.company}</div>
                                            <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem", marginBottom: "0.5rem" }}>
                                                Duration: {exp.startDate} - {exp.endDate || "Present"}
                                            </div>
                                            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>{exp.description}</p>
                                        </div>
                                    ))}
                                    {experience.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No work experience added yet.</p>}
                                </div>

                                <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                    <div className="form-row">
                                        <div>
                                            <label className="form-label">Role/Title</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. React Native Intern" 
                                                value={newExp.role} 
                                                onChange={(e) => setNewExp({ ...newExp, role: e.target.value })} 
                                            />
                                        </div>
                                        <div>
                                            <label className="form-label">Company/Firm</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. Google" 
                                                value={newExp.company} 
                                                onChange={(e) => setNewExp({ ...newExp, company: e.target.value })} 
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div>
                                            <label className="form-label">Start Date</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. May 2025" 
                                                value={newExp.startDate} 
                                                onChange={(e) => setNewExp({ ...newExp, startDate: e.target.value })} 
                                            />
                                        </div>
                                        <div>
                                            <label className="form-label">End Date</label>
                                            <input 
                                                type="text" 
                                                className="form-input" 
                                                placeholder="e.g. August 2025 or Present" 
                                                value={newExp.endDate} 
                                                onChange={(e) => setNewExp({ ...newExp, endDate: e.target.value })} 
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="form-label">Description of work</label>
                                        <textarea 
                                            className="form-input" 
                                            placeholder="Provide bullet points summarizing your features developed, bugs squashed, and tooling used..." 
                                            value={newExp.description} 
                                            onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
                                            rows="2" 
                                        />
                                    </div>
                                    <button type="button" onClick={addExp} className="btn btn-secondary" style={{ alignSelf: "flex-end" }}>
                                        <Plus size={16} /> Add Experience
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "certs" && (
                        <div>
                            <div className="editor-header">
                                <h2>Certifications</h2>
                                <p className="editor-section-desc">Manage verified credentials from professional platforms (AWS, Coursera etc).</p>
                            </div>

                            <div style={{ marginBottom: "1.5rem" }}>
                                {certificates.map((cert, idx) => (
                                    <div key={idx} className="dynamic-item-card">
                                        <button onClick={() => removeCert(idx)} className="remove-btn">
                                            <Trash2 size={16} />
                                        </button>
                                        <h4 style={{ fontSize: "1.1rem" }}>{cert.title}</h4>
                                        <div style={{ color: "var(--secondary)", fontWeight: 500, fontSize: "0.9rem" }}>{cert.issuer}</div>
                                        <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem", display: "flex", gap: "1rem" }}>
                                            <span>Issued: {cert.issueDate}</span>
                                            {cert.url && <a href={cert.url} target="_blank" rel="noreferrer" style={{ color: "var(--primary)" }}>Verify Certificate</a>}
                                        </div>
                                    </div>
                                ))}
                                {certificates.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No certifications listed yet.</p>}
                            </div>

                            <div className="glass-panel" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                                <div className="form-row">
                                    <div>
                                        <label className="form-label">Certificate Title</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. AWS Certified Developer" 
                                            value={newCert.title} 
                                            onChange={(e) => setNewCert({ ...newCert, title: e.target.value })} 
                                        />
                                    </div>
                                    <div>
                                        <label className="form-label">Issuer</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. Amazon Web Services" 
                                            value={newCert.issuer} 
                                            onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })} 
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div>
                                        <label className="form-label">Issue Date</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="e.g. Jan 2026" 
                                            value={newCert.issueDate} 
                                            onChange={(e) => setNewCert({ ...newCert, issueDate: e.target.value })} 
                                        />
                                    </div>
                                    <div>
                                        <label className="form-label">Certificate Verification URL</label>
                                        <input 
                                            type="text" 
                                            className="form-input" 
                                            placeholder="https://..." 
                                            value={newCert.url} 
                                            onChange={(e) => setNewCert({ ...newCert, url: e.target.value })} 
                                        />
                                    </div>
                                </div>
                                <button type="button" onClick={addCert} className="btn btn-secondary" style={{ alignSelf: "flex-end" }}>
                                    <Plus size={16} /> Add Certificate
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === "applications" && (
                        <div>
                            <div className="editor-header">
                                <h2>My Applications</h2>
                                <p className="editor-section-desc">Track and review positions you have applied for.</p>
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                {appliedJobs.map((job) => (
                                    <div key={job._id} className="glass-panel" style={{ padding: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div>
                                            <h3 style={{ fontSize: "1.1rem" }}>{job.title}</h3>
                                            <div style={{ color: "var(--secondary)", fontWeight: 500, fontSize: "0.9rem" }}>{job.company}</div>
                                            <div style={{ color: "var(--text-secondary)", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                                                Location: {job.location} | Salary: {job.salary}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="badge badge-placed">Applied</span>
                                        </div>
                                    </div>
                                ))}

                                {appliedJobs.length === 0 && (
                                    <div className="empty-state">
                                        <Briefcase size={36} className="empty-state-icon" />
                                        <h4>No Applications Yet</h4>
                                        <p style={{ fontSize: "0.85rem", marginTop: "0.25rem" }}>
                                            Visit the job board to find matching internships or software engineering jobs.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

/* ==========================================
   ADMIN DASHBOARD COMPONENT
   ========================================== */
const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState("stats");
    const [stats, setStats] = useState(null);
    const [deptStats, setDeptStats] = useState([]);
    
    // DB lists
    const [students, setStudents] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [selectedJobId, setSelectedJobId] = useState("");
    
    // Status states
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    // Form inputs for Add Job
    const [jobTitle, setJobTitle] = useState("");
    const [jobCompany, setJobCompany] = useState("");
    const [jobLocation, setJobLocation] = useState("");
    const [jobSalary, setJobSalary] = useState("");
    const [jobDesc, setJobDesc] = useState("");
    const [jobReqs, setJobReqs] = useState("");

    // Form inputs for Add Student
    const [studentName, setStudentName] = useState("");
    const [studentEmail, setStudentEmail] = useState("");
    const [studentPassword, setStudentPassword] = useState("Password123");
    const [studentDept, setStudentDept] = useState("Computer Science");
    const [studentCgpa, setStudentCgpa] = useState("");
    const [studentStatus, setStudentStatus] = useState("Seeking Internship");

    const fetchStats = async () => {
        try {
            const res = await fetch(`${API_URL}/stats`);
            if (res.ok) {
                const data = await res.json();
                setStats(data.stats);
                setDeptStats(data.departmentStats);
            }
        } catch (err) {
            console.error("Error fetching stats:", err);
        }
    };

    const fetchStudents = async () => {
        try {
            const res = await fetch(`${API_URL}/portfolios`);
            if (res.ok) {
                const data = await res.json();
                setStudents(data.students || []);
            }
        } catch (err) {
            console.error("Error fetching students:", err);
        }
    };

    const fetchJobs = async () => {
        try {
            const res = await fetch(`${API_URL}/jobs`);
            if (res.ok) {
                const data = await res.json();
                setJobs(data.jobs || []);
                if (data.jobs && data.jobs.length > 0 && !selectedJobId) {
                    setSelectedJobId(data.jobs[0]._id);
                }
            }
        } catch (err) {
            console.error("Error fetching jobs:", err);
        }
    };

    useEffect(() => {
        fetchStats();
        fetchStudents();
        fetchJobs();
    }, []);

    // Create a new job opening
    const handleAddJob = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg("");
        setSuccessMsg("");

        const requirements = jobReqs
            ? jobReqs.split("\n").map(r => r.trim()).filter(Boolean)
            : [];

        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${API_URL}/jobs`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: jobTitle,
                    company: jobCompany,
                    location: jobLocation,
                    salary: jobSalary,
                    description: jobDesc,
                    requirements
                })
            });

            const data = await res.json();
            if (res.ok) {
                setSuccessMsg("Job opening posted successfully!");
                setJobTitle("");
                setJobCompany("");
                setJobLocation("");
                setJobSalary("");
                setJobDesc("");
                setJobReqs("");
                await fetchJobs();
                await fetchStats();
            } else {
                setErrorMsg(data.error || "Failed to create job.");
            }
        } catch (err) {
            console.error("Error adding job:", err);
            setErrorMsg("Server communication error.");
        } finally {
            setLoading(false);
        }
    };

    // Create a new student profile directly
    const handleAddStudent = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg("");
        setSuccessMsg("");

        const cgpaNum = parseFloat(studentCgpa);
        if (isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
            setErrorMsg("CGPA must be between 0 and 10.");
            setLoading(false);
            return;
        }

        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${API_URL}/portfolios`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: studentName,
                    email: studentEmail,
                    password: studentPassword,
                    department: studentDept,
                    cgpa: cgpaNum,
                    placementStatus: studentStatus
                })
            });

            const data = await res.json();
            if (res.ok) {
                setSuccessMsg("Student profile registered successfully!");
                setStudentName("");
                setStudentEmail("");
                setStudentPassword("Password123");
                setStudentCgpa("");
                await fetchStudents();
                await fetchStats();
            } else {
                setErrorMsg(data.error || "Failed to create student profile.");
            }
        } catch (err) {
            console.error("Error registering student:", err);
            setErrorMsg("Server communication error.");
        } finally {
            setLoading(false);
        }
    };

    // Delete student profile
    const handleDeleteStudent = async (studentId) => {
        if (!window.confirm("Are you sure you want to delete this student portfolio? This action is permanent.")) return;
        
        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${API_URL}/portfolios/${studentId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const data = await res.json();
            if (res.ok) {
                setStudents(students.filter(s => s._id !== studentId));
                await fetchStats();
            } else {
                alert(data.error || "Failed to delete student.");
            }
        } catch (err) {
            console.error("Error deleting student:", err);
            alert("Connection error.");
        }
    };

    const selectedJob = jobs.find(j => j._id === selectedJobId);

    return (
        <div className="container section">
            <div style={{ marginBottom: "2.5rem" }}>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
                    Registrar <span className="gradient-text">Console</span>
                </h1>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem" }}>
                    Review real-time placement stats, manage student portfolios, and register company job openings.
                </p>
            </div>

            {/* Admin Tabs */}
            <div className="flex-between glass-panel" style={{ padding: "0.5rem 1.5rem", marginBottom: "2rem", flexWrap: "wrap", gap: "0.5rem" }}>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button 
                        className={`edit-tab-btn ${activeTab === "stats" ? "active" : ""}`}
                        onClick={() => { setActiveTab("stats"); setErrorMsg(""); setSuccessMsg(""); }}
                        style={{ padding: "0.5rem 1rem" }}
                    >
                        <PieChart size={15} style={{ marginRight: "0.3rem", display: "inline" }} /> Insights Dashboard
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "students" ? "active" : ""}`}
                        onClick={() => { setActiveTab("students"); setErrorMsg(""); setSuccessMsg(""); }}
                        style={{ padding: "0.5rem 1rem" }}
                    >
                        <Users size={15} style={{ marginRight: "0.3rem", display: "inline" }} /> Manage Students ({students.length})
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "jobs" ? "active" : ""}`}
                        onClick={() => { setActiveTab("jobs"); setErrorMsg(""); setSuccessMsg(""); }}
                        style={{ padding: "0.5rem 1rem" }}
                    >
                        <Briefcase size={15} style={{ marginRight: "0.3rem", display: "inline" }} /> Job Applicants
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "add_job" ? "active" : ""}`}
                        onClick={() => { setActiveTab("add_job"); setErrorMsg(""); setSuccessMsg(""); }}
                        style={{ padding: "0.5rem 1rem" }}
                    >
                        <PlusCircle size={15} style={{ marginRight: "0.3rem", display: "inline" }} /> Post Job
                    </button>
                    <button 
                        className={`edit-tab-btn ${activeTab === "add_student" ? "active" : ""}`}
                        onClick={() => { setActiveTab("add_student"); setErrorMsg(""); setSuccessMsg(""); }}
                        style={{ padding: "0.5rem 1rem" }}
                    >
                        <PlusCircle size={15} style={{ marginRight: "0.3rem", display: "inline" }} /> Register Student
                    </button>
                </div>
            </div>

            {/* Error/Success banners */}
            {successMsg && (
                <div style={{
                    background: "rgba(34, 197, 94, 0.1)",
                    border: "1px solid rgba(34, 197, 94, 0.3)",
                    color: "#4ade80",
                    padding: "0.75rem 1.25rem",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "1.5rem",
                    textAlign: "center",
                    fontSize: "0.95rem"
                }}>
                    {successMsg}
                </div>
            )}
            {errorMsg && (
                <div style={{
                    background: "rgba(239, 68, 68, 0.1)",
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                    color: "#ef4444",
                    padding: "0.75rem 1.25rem",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "1.5rem",
                    textAlign: "center",
                    fontSize: "0.95rem"
                }}>
                    {errorMsg}
                </div>
            )}

            {/* Stats Insights Panel */}
            {activeTab === "stats" && (
                <div>
                    <div className="stats-grid" style={{ marginBottom: "3rem" }}>
                        <div className="glass-panel stat-card">
                            <div className="stat-icon"><TrendingUp size={24} /></div>
                            <div>
                                <div className="stat-value">{stats?.placementRate || 0}%</div>
                                <div className="stat-label">Hiring Velocity</div>
                            </div>
                        </div>
                        <div className="glass-panel stat-card">
                            <div className="stat-icon"><Users size={24} /></div>
                            <div>
                                <div className="stat-value">{stats?.totalStudents || 0}</div>
                                <div className="stat-label">Total Student Profiles</div>
                            </div>
                        </div>
                        <div className="glass-panel stat-card">
                            <div className="stat-icon"><CheckCircle size={24} /></div>
                            <div>
                                <div className="stat-value">{stats?.placedStudents || 0}</div>
                                <div className="stat-label">Placed Students</div>
                            </div>
                        </div>
                        <div className="glass-panel stat-card">
                            <div className="stat-icon"><Briefcase size={24} /></div>
                            <div>
                                <div className="stat-value">{stats?.totalJobs || 0}</div>
                                <div className="stat-label">Active Job Openings</div>
                            </div>
                        </div>
                    </div>

                    <div className="dept-stats-panel">
                        <h2>Branch Metrics</h2>
                        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>Branch-wise breakdown showing student placement progress.</p>
                        
                        <div className="dept-grid">
                            {deptStats.map((dept, idx) => (
                                <div key={idx} className="glass-panel dept-bar-card">
                                    <div className="dept-header">
                                        <span className="dept-name">{dept.name}</span>
                                        <span className="dept-percentage">{dept.rate}%</span>
                                    </div>
                                    <div className="progress-track">
                                        <div className="progress-bar" style={{ width: `${dept.rate}%` }}></div>
                                    </div>
                                    <div className="dept-info">
                                        <span>{dept.placed} Placed</span>
                                        <span>{dept.total} Total</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Students List Management */}
            {activeTab === "students" && (
                <div className="glass-card" style={{ padding: "2rem", overflowX: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                        <h3>Registered Student Profiles</h3>
                        <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Total: {students.length} Candidates</span>
                    </div>

                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.95rem" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
                                <th style={{ padding: "1rem" }}>Name</th>
                                <th style={{ padding: "1rem" }}>Department</th>
                                <th style={{ padding: "1rem" }}>CGPA</th>
                                <th style={{ padding: "1rem" }}>Placement Status</th>
                                <th style={{ padding: "1rem", textAlign: "right" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((std) => (
                                <tr key={std._id} style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.03)" }}>
                                    <td style={{ padding: "1rem", fontWeight: 500 }}>{std.name}<div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 400 }}>{std.email}</div></td>
                                    <td style={{ padding: "1rem" }}>{std.department}</td>
                                    <td style={{ padding: "1rem", fontWeight: 600 }}>{std.cgpa}</td>
                                    <td style={{ padding: "1rem" }}>
                                        <span className={`badge ${
                                            std.placementStatus === "Placed" ? "badge-placed" : 
                                            std.placementStatus === "Seeking Internship" ? "badge-seeking" : "badge-unplaced"
                                        }`}>{std.placementStatus}</span>
                                    </td>
                                    <td style={{ padding: "1rem", textAlign: "right" }}>
                                        <button 
                                            onClick={() => handleDeleteStudent(std._id)}
                                            className="btn btn-secondary btn-icon" 
                                            style={{ color: "var(--accent-red)" }}
                                            title="Delete Profile"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {students.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>No students registered.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Jobs Applicant Review */}
            {activeTab === "jobs" && (
                <div className="jobs-layout">
                    {/* List of Jobs */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        {jobs.map((job) => {
                            const isSelected = selectedJobId === job._id;
                            return (
                                <div 
                                    key={job._id} 
                                    className={`glass-panel job-card ${isSelected ? "active" : ""}`}
                                    onClick={() => setSelectedJobId(job._id)}
                                >
                                    <h3 className="job-title">{job.title}</h3>
                                    <div className="job-company">{job.company}</div>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                                        <span>Location: {job.location}</span>
                                        <span style={{ fontWeight: 600, color: "var(--primary)" }}>{job.applicants.length} Applicants</span>
                                    </div>
                                </div>
                            );
                        })}
                        {jobs.length === 0 && (
                            <div className="empty-state glass-panel">
                                <Briefcase size={36} className="empty-state-icon" />
                                <h4>No Active Openings</h4>
                            </div>
                        )}
                    </div>

                    {/* Applicants Detail View */}
                    <div>
                        {selectedJob ? (
                            <div className="glass-card job-details-panel">
                                <h3 style={{ fontSize: "1.3rem" }}>Applicants for {selectedJob.title}</h3>
                                <div style={{ fontSize: "0.95rem", color: "var(--secondary)", fontWeight: 500, marginBottom: "1.5rem" }}>
                                    {selectedJob.company} ({selectedJob.applicants.length} applied)
                                </div>

                                <div className="job-applicants-list">
                                    {selectedJob.applicants.map((app) => (
                                        <div key={app._id} className="applicant-row">
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{app.name}</div>
                                                <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                                                    {app.department} | CGPA: {app.cgpa}
                                                </div>
                                            </div>
                                            <div>
                                                <span className={`badge ${
                                                    app.placementStatus === "Placed" ? "badge-placed" : "badge-seeking"
                                                }`}>{app.placementStatus}</span>
                                            </div>
                                        </div>
                                    ))}

                                    {selectedJob.applicants.length === 0 && (
                                        <div className="empty-state" style={{ padding: "2rem" }}>
                                            <Users size={36} className="empty-state-icon" />
                                            <h4>No Applicants Yet</h4>
                                            <p style={{ fontSize: "0.8rem" }}>Students will show up here once they apply to this opening.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="glass-card flex-center" style={{ height: "200px" }}>
                                <p style={{ color: "var(--text-muted)" }}>Select a job from the list to view applicants.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Post a Job Form */}
            {activeTab === "add_job" && (
                <div className="glass-card" style={{ maxWidth: "700px", margin: "0 auto" }}>
                    <div className="editor-header">
                        <h2>Post a New Job Opening</h2>
                        <p className="editor-section-desc">Create details for internships or software engineering jobs available to candidates.</p>
                    </div>

                    <form onSubmit={handleAddJob}>
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="job-title">Job Title</label>
                                <input 
                                    id="job-title" 
                                    type="text" 
                                    className="form-input" 
                                    placeholder="e.g. Associate Full-Stack Developer" 
                                    value={jobTitle} 
                                    onChange={(e) => setJobTitle(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="job-company">Company</label>
                                <input 
                                    id="job-company" 
                                    type="text" 
                                    className="form-input" 
                                    placeholder="e.g. Google" 
                                    value={jobCompany} 
                                    onChange={(e) => setJobCompany(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="job-location">Location</label>
                                <input 
                                    id="job-location" 
                                    type="text" 
                                    className="form-input" 
                                    placeholder="e.g. Mountain View, CA (Hybrid)" 
                                    value={jobLocation} 
                                    onChange={(e) => setJobLocation(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="job-salary">Salary Range</label>
                                <input 
                                    id="job-salary" 
                                    type="text" 
                                    className="form-input" 
                                    placeholder="e.g. $120,000 - $140,000 / year" 
                                    value={jobSalary} 
                                    onChange={(e) => setJobSalary(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="job-requirements">Job Requirements (one requirement per line)</label>
                            <textarea 
                                id="job-requirements" 
                                className="form-input" 
                                placeholder="Strong knowledge of React and Node.js&#10;Understand database systems (NoSQL and SQL)&#10;GCP experience is a plus" 
                                value={jobReqs} 
                                onChange={(e) => setJobReqs(e.target.value)} 
                                rows="3" 
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="job-desc">Detailed Description</label>
                            <textarea 
                                id="job-desc" 
                                className="form-input" 
                                placeholder="Looking for an associate full stack engineer to build features for the core search team and developer experience dashboards..." 
                                value={jobDesc} 
                                onChange={(e) => setJobDesc(e.target.value)} 
                                rows="4" 
                                required 
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn btn-primary" 
                            style={{ width: "100%", padding: "0.85rem", marginTop: "1rem" }}
                            disabled={loading}
                        >
                            {loading ? "Publishing Job..." : "Publish Job Opening"}
                        </button>
                    </form>
                </div>
            )}

            {/* Manually Register a Student Form */}
            {activeTab === "add_student" && (
                <div className="glass-card" style={{ maxWidth: "600px", margin: "0 auto" }}>
                    <div className="editor-header">
                        <h2>Manually Register a Student Profile</h2>
                        <p className="editor-section-desc">Create a verified student login. Demographics and profiles can then be edited by the student.</p>
                    </div>

                    <form onSubmit={handleAddStudent}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="std-name">Full Name</label>
                            <input 
                                id="std-name" 
                                type="text" 
                                className="form-input" 
                                placeholder="e.g. Sarah Jenkins" 
                                value={studentName} 
                                onChange={(e) => setStudentName(e.target.value)} 
                                required 
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="std-email">Email Address</label>
                                <input 
                                    id="std-email" 
                                    type="email" 
                                    className="form-input" 
                                    placeholder="sarah.jenkins@gmail.com" 
                                    value={studentEmail} 
                                    onChange={(e) => setStudentEmail(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" htmlFor="std-pwd">Default Password</label>
                                <input 
                                    id="std-pwd" 
                                    type="text" 
                                    className="form-input" 
                                    value={studentPassword} 
                                    onChange={(e) => setStudentPassword(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label" htmlFor="std-dept">Department</label>
                                <select 
                                    id="std-dept" 
                                    className="form-input" 
                                    value={studentDept} 
                                    onChange={(e) => setStudentDept(e.target.value)}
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
                                <label className="form-label" htmlFor="std-cgpa">Initial CGPA</label>
                                <input 
                                    id="std-cgpa" 
                                    type="number" 
                                    step="0.01" 
                                    min="0" 
                                    max="10" 
                                    className="form-input" 
                                    placeholder="8.8" 
                                    value={studentCgpa} 
                                    onChange={(e) => setStudentCgpa(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="std-status">Placement Status</label>
                            <select 
                                id="std-status" 
                                className="form-input" 
                                value={studentStatus} 
                                onChange={(e) => setStudentStatus(e.target.value)}
                                style={{ background: "var(--bg-dark)" }}
                            >
                                <option value="Seeking Internship">Seeking Internship</option>
                                <option value="Placed">Placed</option>
                                <option value="Unplaced">Unplaced</option>
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            className="btn btn-primary" 
                            style={{ width: "100%", padding: "0.85rem", marginTop: "1rem" }}
                            disabled={loading}
                        >
                            {loading ? "Registering Student..." : "Register Student"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
