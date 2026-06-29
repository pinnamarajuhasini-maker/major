const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const Job = require("../models/Job");

// GET - Retrieve aggregated placement dashboard statistics
router.get("/", async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments({ role: "student" });
        const placedStudents = await Student.countDocuments({ role: "student", placementStatus: "Placed" });
        const unplacedStudents = await Student.countDocuments({ role: "student", placementStatus: "Unplaced" });
        const seekingInternship = await Student.countDocuments({ role: "student", placementStatus: "Seeking Internship" });
        const totalJobs = await Job.countDocuments();

        // Calculate placement percentage
        const placementRate = totalStudents > 0 ? Math.round((placedStudents / totalStudents) * 100) : 0;

        // Calculate average CGPA
        const allStudents = await Student.find({ role: "student" }).select("cgpa department placementStatus");
        const totalCgpa = allStudents.reduce((sum, s) => sum + (s.cgpa || 0), 0);
        const averageCgpa = totalStudents > 0 ? Number((totalCgpa / totalStudents).toFixed(2)) : 0;

        // Department-wise breakdown
        const depts = ["Computer Science", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Information Technology"];
        const departmentStats = depts.map(dept => {
            const deptStudents = allStudents.filter(s => s.department === dept);
            const deptTotal = deptStudents.length;
            const deptPlaced = deptStudents.filter(s => s.placementStatus === "Placed").length;
            const deptRate = deptTotal > 0 ? Math.round((deptPlaced / deptTotal) * 100) : 0;
            return {
                name: dept,
                total: deptTotal,
                placed: deptPlaced,
                rate: deptRate
            };
        });

        res.json({
            stats: {
                totalStudents,
                placedStudents,
                unplacedStudents,
                seekingInternship,
                totalJobs,
                placementRate,
                averageCgpa
            },
            departmentStats
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
