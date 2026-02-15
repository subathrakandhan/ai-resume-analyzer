const express = require("express");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");

const router = express.Router();

// ================= SKILLS DATABASE =================
const skillsDB = [
  "html", "css", "javascript", "react", "node",
  "express", "mongodb", "java", "python",
  "figma", "ui/ux", "tailwind", "typescript"
];

// ================= ROLE SKILLS =================
const roleSkills = {
  "frontend developer": ["html", "css", "javascript", "react", "tailwind"],
  "backend developer": ["node", "express", "mongodb"],
  "full stack developer": ["html", "css", "javascript", "react", "node", "mongodb"]
};

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// ================= ROUTE =================
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const role = (req.body.role || "").toLowerCase();

    const buffer = fs.readFileSync(req.file.path);
    const data = await pdfParse(buffer);
    const text = data.text.toLowerCase();

    // 🔍 SKILL DETECTION
    const foundSkills = skillsDB.filter(skill => text.includes(skill));

    // 🧮 SCORE
    const score = Math.min(foundSkills.length * 10, 100);

    // 🎯 ROLE MATCHING
    let missingSkills = [];
    if (roleSkills[role]) {
      missingSkills = roleSkills[role].filter(
        skill => !foundSkills.includes(skill)
      );
    }

    // 🤖 AI-LIKE SUGGESTIONS
    let suggestions = [];
    if (!role) {
      suggestions.push("Provide a target role for better analysis.");
    } else if (missingSkills.length > 0) {
      suggestions.push(`Learn: ${missingSkills.join(", ")}`);
      suggestions.push("Build projects using missing skills.");
      suggestions.push("Add these skills to your resume after practice.");
    } else {
      suggestions.push("Great match! Your resume fits the role.");
    }

    res.json({
      role: role || "not provided",
      score,
      skillsFound: foundSkills,
      missingSkills,
      suggestions
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
