const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");
const auth = require("../middleware/auth");

// Register a new user (Student or Admin)
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, department, cgpa, bio, role } = req.body;

        const existing = await Student.findOne({ email });
        if (existing) {
            return res.status(400).json({ error: "Email is already registered" });
        }

        // Force a default password if not provided
        const studentPassword = password || "Password123";

        const user = new Student({
            name,
            email,
            password: studentPassword,
            department,
            cgpa: Number(cgpa),
            bio: bio || "",
            role: role || "student" // Allows creating admins
        });

        await user.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "changeme", { expiresIn: "1d" });

        const responseData = user.toObject();
        delete responseData.password;

        res.status(201).json({
            message: "Registration successful!",
            token,
            student: responseData
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await Student.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid credentials" });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "changeme", { expiresIn: "1d" });

        const responseData = user.toObject();
        delete responseData.password;

        res.json({
            message: "Login successful!",
            token,
            student: responseData
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get current logged-in user profile
router.get("/me", auth, async (req, res) => {
    res.json({ student: req.user });
});

module.exports = router;
