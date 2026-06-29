const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const auth = async (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "Access denied. No token provided." });
        }

        const token = authHeader.replace("Bearer ", "");
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "changeme");
        
        const student = await Student.findById(decoded.id).select("-password");
        if (!student) {
            return res.status(401).json({ error: "Authentication failed. User not found." });
        }

        req.user = student;
        req.token = token;
        next();
    } catch (err) {
        res.status(401).json({ error: "Invalid token. Authentication failed." });
    }
};

module.exports = auth;
