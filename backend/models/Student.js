const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    url: String,
    github: String,
    technologies: [String]
});

const SkillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    level: { type: String, enum: ["Beginner", "Intermediate", "Expert", "Advanced"], default: "Intermediate" }
});

const EducationSchema = new mongoose.Schema({
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    startYear: String,
    endYear: String
});

const ExperienceSchema = new mongoose.Schema({
    company: { type: String, required: true },
    role: { type: String, required: true },
    startDate: String,
    endDate: String,
    description: String
});

const CertificateSchema = new mongoose.Schema({
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    issueDate: String,
    url: String
});

const StudentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    department: { type: String, required: true },
    cgpa: { type: Number, required: true },
    bio: { type: String, default: "" },
    avatar: { type: String, default: "" },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    placementStatus: { type: String, enum: ["Unplaced", "Placed", "Seeking Internship"], default: "Seeking Internship" },
    projects: [ProjectSchema],
    skills: [SkillSchema],
    education: [EducationSchema],
    experience: [ExperienceSchema],
    certificates: [CertificateSchema],
    socialLinks: {
        github: { type: String, default: "" },
        linkedin: { type: String, default: "" },
        twitter: { type: String, default: "" },
        website: { type: String, default: "" }
    }
}, { timestamps: true });

// Pre-save middleware to hash the password before saving
StudentSchema.pre("save", async function(next) {
    if (!this.isModified("password")) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// Compare password method
StudentSchema.methods.comparePassword = async function(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("Student", StudentSchema);
