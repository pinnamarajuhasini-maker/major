const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const auth = require("../middleware/auth");

// GET - Load all student portfolios with optional query filters (Search, Department, CGPA, Skill, Placement Status)
router.get("/", async (req, res) => {
    try {
        const { search, department, minCgpa, skill, placementStatus } = req.query;
        let query = { role: "student" }; // Only return student profiles

        // Name Search
        if (search) {
            query.name = { $regex: search, $options: "i" };
        }

        // Department Filter
        if (department) {
            query.department = department;
        }

        // CGPA Filter
        if (minCgpa) {
            query.cgpa = { $gte: Number(minCgpa) };
        }

        // Skill Filter
        if (skill) {
            query["skills.name"] = { $regex: skill, $options: "i" };
        }

        // Placement Status Filter
        if (placementStatus) {
            query.placementStatus = placementStatus;
        }

        const students = await Student.find(query).select("-password").sort({ createdAt: -1 });
        res.json({ students });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Retrieve single portfolio (public profile)
router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");
        if (!student) {
            return res.status(404).json({ error: "Student profile not found" });
        }
        res.json({ student });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST - Registrar/Admin adds a student profile directly
router.post("/", auth, async (req, res) => {
    try {
        // Only admin/registrar can add students
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Access denied. Admin role required." });
        }

        const { name, email, department, cgpa, password, placementStatus } = req.body;
        const studentPassword = password || "Password123";

        const existing = await Student.findOne({ email });
        if (existing) {
            return res.status(400).json({ error: "Email is already registered" });
        }

        const newStudent = new Student({
            name,
            email,
            department,
            cgpa: Number(cgpa),
            password: studentPassword,
            placementStatus: placementStatus || "Seeking Internship"
        });

        await newStudent.save();
        const responseData = newStudent.toObject();
        delete responseData.password;

        res.status(201).json({
            message: "Student profile created successfully!",
            student: responseData
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT - Update student portfolio details (protected, self or admin)
router.put("/:id", auth, async (req, res) => {
    try {
        const studentId = req.params.id;

        // Authorization check: student can only edit their own, unless they are admin
        if (req.user._id.toString() !== studentId && req.user.role !== "admin") {
            return res.status(403).json({ error: "Access denied. You can only edit your own portfolio." });
        }

        const {
            name,
            email,
            department,
            cgpa,
            bio,
            avatar,
            placementStatus,
            projects,
            skills,
            education,
            experience,
            certificates,
            socialLinks
        } = req.body;

        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }

        // Update fields if provided
        if (name !== undefined) student.name = name;
        if (email !== undefined) student.email = email;
        if (department !== undefined) student.department = department;
        if (cgpa !== undefined) student.cgpa = Number(cgpa);
        if (bio !== undefined) student.bio = bio;
        if (avatar !== undefined) student.avatar = avatar;
        if (placementStatus !== undefined) student.placementStatus = placementStatus;
        if (projects !== undefined) student.projects = projects;
        if (skills !== undefined) student.skills = skills;
        if (education !== undefined) student.education = education;
        if (experience !== undefined) student.experience = experience;
        if (certificates !== undefined) student.certificates = certificates;
        if (socialLinks !== undefined) student.socialLinks = socialLinks;

        await student.save();

        const responseData = student.toObject();
        delete responseData.password;

        res.json({
            message: "Portfolio updated successfully!",
            student: responseData
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE - Delete student profile (admin only)
router.delete("/:id", auth, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Access denied. Admin role required." });
        }

        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }

        res.json({ message: "Student profile deleted successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
