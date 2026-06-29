const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const Student = require("../models/Student");
const auth = require("../middleware/auth");

// GET - Load all jobs with applicant details populated
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate({
                path: "applicants",
                select: "name email department cgpa placementStatus"
            })
            .sort({ createdAt: -1 });
        res.json({ jobs });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Single job details
router.get("/:id", async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate({
                path: "applicants",
                select: "name email department cgpa placementStatus"
            });
        if (!job) {
            return res.status(404).json({ error: "Job opening not found." });
        }
        res.json({ job });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST - Post a new job (Admin only)
router.post("/", auth, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Access denied. Admin permissions required." });
        }

        const { title, company, description, requirements, salary, location } = req.body;

        const job = new Job({
            title,
            company,
            description,
            requirements: requirements || [],
            salary,
            location
        });

        await job.save();
        res.status(201).json({ message: "Job opening created successfully!", job });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST - Apply for a job (Student only)
router.post("/:id/apply", auth, async (req, res) => {
    try {
        if (req.user.role !== "student") {
            return res.status(403).json({ error: "Only student profiles can apply for jobs." });
        }

        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ error: "Job opening not found." });
        }

        // Check if student already applied
        if (job.applicants.includes(req.user._id)) {
            return res.status(400).json({ error: "You have already applied for this job." });
        }

        job.applicants.push(req.user._id);
        await job.save();

        res.json({ message: "Applied successfully!", job });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
