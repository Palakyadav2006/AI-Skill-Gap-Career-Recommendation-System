const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(bodyParser.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

const careers = JSON.parse(
    fs.readFileSync("./data/careers.json", "utf-8")
);

app.post("/recommend", (req, res) => {

    const { skills, interest, cgpa } = req.body;

    let bestCareer = null;
    let maxMatch = 0;

    careers.forEach(career => {

        const matchedSkills = career.skills.filter(skill =>
            skills.includes(skill)
        );

        if (matchedSkills.length > maxMatch) {
            maxMatch = matchedSkills.length;

            const missingSkills = career.skills.filter(
                skill => !skills.includes(skill)
            );

            bestCareer = {
                career: career.name,
                matchedSkills,
                missingSkills,
                roadmap: career.roadmap
            };
        }
    });

    res.json(bestCareer);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});