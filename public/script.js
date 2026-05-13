document.getElementById("careerForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const skills = document.getElementById("skills")
    .value
    .split(",")
    .map(skill => skill.trim());

    const interest = document.getElementById("interest").value;

    const cgpa = document.getElementById("cgpa").value;

    const response = await fetch("/recommend", {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            skills,
            interest,
            cgpa
        })

    });

    const data = await response.json();

    document.getElementById("result").innerHTML = `

        <p><strong>Recommended Career:</strong> ${data.career}</p>

        <p><strong>Matched Skills:</strong>
        ${data.matchedSkills.join(", ")}</p>

        <p><strong>Missing Skills:</strong>
        ${data.missingSkills.join(", ")}</p>

        <p><strong>Learning Roadmap:</strong></p>

        <ul>
            ${data.roadmap.map(step => `<li>${step}</li>`).join("")}
        </ul>

    `;
});