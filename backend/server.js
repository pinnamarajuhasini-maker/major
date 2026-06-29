const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const portfolioRoutes = require("./routes/portfolioRoutes");
const jobRoutes = require("./routes/jobRoutes");
const statsRoutes = require("./routes/statsRoutes");

const Student = require("./models/Student");
const Job = require("./models/Job");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/portfolios", portfolioRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/stats", statsRoutes);

// Base route
app.get("/", (req, res) => {
    res.json({ message: "Student Portfolio & Placement API running successfully." });
});

// Database connection & Seeding
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/student_portfolio";

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log("Connected to MongoDB successfully!");
        await seedDatabase();
        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
    });

// Seeding function to initialize demo data
async function seedDatabase() {
    try {
        const studentCount = await Student.countDocuments();
        if (studentCount > 0) {
            console.log("Database already has records. Skipping seed.");
            return;
        }

        console.log("Seeding initial database records...");

        // 1. Seed Admin
        const adminUser = new Student({
            name: "System Administrator",
            email: "admin@placement.com",
            password: "AdminPassword123", // Hashes automatically via schema hook
            department: "Administration",
            cgpa: 10,
            role: "admin",
            placementStatus: "Placed",
            bio: "Manage students, jobs, and view real-time placement statistics."
        });
        await adminUser.save();
        console.log("Admin seeded: admin@placement.com / AdminPassword123");

        // 2. Seed Students
        const demoStudents = [
            {
                name: "John Doe",
                email: "john.doe@gmail.com",
                password: "Password123",
                department: "Computer Science",
                cgpa: 9.1,
                bio: "Passionate Full-Stack Developer with experience in React and Node.js. Enjoys building scalable web applications.",
                placementStatus: "Placed",
                skills: [
                    { name: "React", level: "Advanced" },
                    { name: "Node.js", level: "Expert" },
                    { name: "MongoDB", level: "Intermediate" },
                    { name: "JavaScript", level: "Advanced" }
                ],
                projects: [
                    {
                        title: "E-Commerce App",
                        description: "A complete MERN stack shopping site featuring Stripe gateway payments and user dashboards.",
                        url: "https://shop-demo.com",
                        github: "https://github.com/johndoe/shop-demo",
                        technologies: ["React", "Express", "MongoDB", "Redux"]
                    }
                ],
                education: [
                    {
                        institution: "State Engineering College",
                        degree: "Bachelor of Technology in Computer Science",
                        startYear: "2022",
                        endYear: "2026"
                    }
                ],
                experience: [
                    {
                        company: "Dev Corp",
                        role: "React Intern",
                        startDate: "June 2025",
                        endDate: "August 2025",
                        description: "Developed and optimized state components, increasing application speed by 15%."
                    }
                ],
                certificates: [
                    {
                        title: "AWS Certified Developer",
                        issuer: "Amazon Web Services",
                        issueDate: "Jan 2026",
                        url: "https://aws.amazon.com"
                    }
                ],
                socialLinks: {
                    github: "https://github.com/john-doe",
                    linkedin: "https://linkedin.com/in/john-doe",
                    twitter: "https://twitter.com/john_doe",
                    website: "https://johndoe.dev"
                }
            },
            {
                name: "Jane Smith",
                email: "jane.smith@gmail.com",
                password: "Password123",
                department: "Information Technology",
                cgpa: 8.8,
                bio: "Aspiring software engineer specializing in UI/UX and React Native. Looking for opportunities in Frontend development.",
                placementStatus: "Seeking Internship",
                skills: [
                    { name: "React Native", level: "Expert" },
                    { name: "Figma", level: "Advanced" },
                    { name: "CSS/HTML", level: "Expert" },
                    { name: "TypeScript", level: "Intermediate" }
                ],
                projects: [
                    {
                        title: "FitTrack Mobile App",
                        description: "A cross-platform fitness log app targeting gym-goers to log routines.",
                        url: "",
                        github: "https://github.com/janesmith/fittrack",
                        technologies: ["React Native", "Expo", "Firebase"]
                    }
                ],
                education: [
                    {
                        institution: "State Engineering College",
                        degree: "Bachelor of Technology in IT",
                        startYear: "2022",
                        endYear: "2026"
                    }
                ],
                experience: [
                    {
                        company: "Design House",
                        role: "UI Engineer",
                        startDate: "May 2025",
                        endDate: "July 2025",
                        description: "Designed prototypes and engineered reusable CSS layouts for client landing sites."
                    }
                ],
                certificates: [
                    {
                        title: "Professional UI Designer Certificate",
                        issuer: "Interaction Design Foundation",
                        issueDate: "March 2025",
                        url: ""
                    }
                ],
                socialLinks: {
                    github: "https://github.com/janesmith",
                    linkedin: "https://linkedin.com/in/janesmith"
                }
            },
            {
                name: "Alex Johnson",
                email: "alex.j@gmail.com",
                password: "Password123",
                department: "Electrical Engineering",
                cgpa: 7.9,
                bio: "Interested in Embedded systems, IoT, and backend development with Python.",
                placementStatus: "Seeking Internship",
                skills: [
                    { name: "Python", level: "Advanced" },
                    { name: "C++", level: "Advanced" },
                    { name: "Arduino/Raspberry Pi", level: "Expert" }
                ],
                projects: [
                    {
                        title: "Smart Home Automation System",
                        description: "Built an IoT system communicating with server via MQTT to toggle home appliances.",
                        url: "",
                        github: "https://github.com/alexj/smarthome",
                        technologies: ["Python", "MQTT", "Arduino", "Flask"]
                    }
                ],
                education: [
                    {
                        institution: "State Engineering College",
                        degree: "B.Tech in Electrical Engineering",
                        startYear: "2022",
                        endYear: "2026"
                    }
                ],
                experience: [],
                certificates: []
            },
            {
                name: "Emma Watson",
                email: "emma.watson@gmail.com",
                password: "Password123",
                department: "Computer Science",
                cgpa: 9.4,
                bio: "Data science enthusiast and backend developer. Passionate about machine learning pipelines and REST APIs.",
                placementStatus: "Placed",
                skills: [
                    { name: "Node.js", level: "Advanced" },
                    { name: "Python", level: "Expert" },
                    { name: "SQL", level: "Advanced" },
                    { name: "Docker", level: "Intermediate" }
                ],
                projects: [
                    {
                        title: "Insight Analytics Engine",
                        description: "A backend service parsing heavy CSV analytics logs and producing dashboard summaries.",
                        url: "",
                        github: "https://github.com/emmawatson/insight",
                        technologies: ["Node.js", "Express", "PostgreSQL", "Docker"]
                    }
                ],
                education: [
                    {
                        institution: "State Engineering College",
                        degree: "B.Tech in Computer Science",
                        startYear: "2022",
                        endYear: "2026"
                    }
                ],
                experience: [
                    {
                        company: "Analytics Group",
                        role: "Backend Intern",
                        startDate: "Jan 2025",
                        endDate: "April 2025",
                        description: "Maintained SQL database instances, improving query indexing speeds by 25%."
                    }
                ],
                certificates: [],
                socialLinks: {
                    github: "https://github.com/emmawatson",
                    linkedin: "https://linkedin.com/in/emmawatson"
                }
            }
        ];

        for (const s of demoStudents) {
            const student = new Student(s);
            await student.save();
        }
        console.log("Students seeded successfully!");

        // 3. Seed Jobs
        const demoJobs = [
            {
                title: "Associate Full-Stack Developer",
                company: "Google",
                description: "Looking for an associate full stack engineer to build features for the core search team and developer experience dashboards.",
                requirements: [
                    "Strong knowledge of React and Node.js",
                    "Understand database systems (NoSQL and SQL)",
                    "Basic understanding of CI/CD and cloud structures (GCP preferred)"
                ],
                salary: "$120,000 - $140,000 / year",
                location: "Mountain View, CA (Hybrid)"
            },
            {
                title: "Frontend Development Intern",
                company: "Meta",
                description: "Join the Facebook web experience team as an intern. Work with modern UI components and scale applications to millions of users.",
                requirements: [
                    "Strong HTML, CSS, JavaScript core foundations",
                    "React.js profile with state management (Redux / Context)",
                    "Portfolio showing at least two high-quality web applications"
                ],
                salary: "$8,000 / month",
                location: "Menlo Park, CA (Onsite)"
            },
            {
                title: "Backend Software Engineer",
                company: "Netflix",
                description: "Optimize media catalog services and scale our high-throughput payment systems.",
                requirements: [
                    "Solid Node.js / Python expertise",
                    "Experience with microservices and container tools like Docker",
                    "High interest in writing optimized database queries"
                ],
                salary: "Not disclosed",
                location: "Remote (US / Canada)"
            }
        ];

        for (const j of demoJobs) {
            const job = new Job(j);
            await job.save();
        }
        console.log("Jobs seeded successfully!");
        console.log("Database seeding completed.");
    } catch (err) {
        console.error("Error seeding database:", err);
    }
}
