// Healthcare Feature Engineering Script

const form = document.getElementById("patientForm");
const tableBody = document.getElementById("tableBody");

// Risk counters
let lowRisk = 0;
let mediumRisk = 0;
let highRisk = 0;

// Load existing data
let patients = JSON.parse(localStorage.getItem("patients")) || [];

// Chart setup
const ctx = document.getElementById("riskChart");

const riskChart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: ["Low Risk", "Medium Risk", "High Risk"],
        datasets: [{
            label: "Patient Risk Distribution",
            data: [0, 0, 0]
        }]
    },
    options: {
        responsive: true
    }
});

// Function to calculate features
function generateFeatures(age, weight, height, bp, glucose){

    let heightMeters = height / 100;

    let bmi = weight / (heightMeters * heightMeters);

    let ageGroup;

    if(age < 18) ageGroup = "Child";
    else if(age < 40) ageGroup = "Adult";
    else if(age < 60) ageGroup = "Middle Age";
    else ageGroup = "Senior";

    let score = 0;

    if(bmi > 30) score += 2;
    if(bp > 140) score += 2;
    if(glucose > 120) score += 2;
    if(age > 50) score += 1;

    let risk;

    if(score <= 2) risk = "Low";
    else if(score <= 4) risk = "Medium";
    else risk = "High";

    return {
        bmi: bmi.toFixed(2),
        ageGroup: ageGroup,
        risk: risk
    };
}

// Function to update chart
function updateChart(){

    riskChart.data.datasets[0].data = [lowRisk, mediumRisk, highRisk];

    riskChart.update();

}

// Function to render table
function renderTable(){

    tableBody.innerHTML = "";

    lowRisk = 0;
    mediumRisk = 0;
    highRisk = 0;

    patients.forEach(patient => {

        let row = `
        <tr>
            <td>${patient.age}</td>
            <td>${patient.bmi}</td>
            <td>${patient.ageGroup}</td>
            <td>${patient.risk}</td>
        </tr>
        `;

        tableBody.innerHTML += row;

        if(patient.risk === "Low") lowRisk++;
        else if(patient.risk === "Medium") mediumRisk++;
        else highRisk++;

    });

    updateChart();

}

// Form submit event
form.addEventListener("submit", function(e){

    e.preventDefault();

    let age = parseInt(document.getElementById("age").value);
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);
    let bp = parseInt(document.getElementById("bp").value);
    let glucose = parseInt(document.getElementById("glucose").value);

    let features = generateFeatures(age, weight, height, bp, glucose);

    let patient = {
        age: age,
        bmi: features.bmi,
        ageGroup: features.ageGroup,
        risk: features.risk
    };

    patients.push(patient);

    localStorage.setItem("patients", JSON.stringify(patients));

    renderTable();

    form.reset();

});

// Load table on start
renderTable();