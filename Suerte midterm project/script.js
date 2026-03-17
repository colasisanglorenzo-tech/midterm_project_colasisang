// Health Programs Data
const programs = [
"Free Vaccination Drive - March 20",
"Medical Mission - April 5",
"Community Health Seminar - April 10"
];

const programList = document.getElementById("programList");

programs.forEach(program=>{
    const p = document.createElement("p");
    p.textContent = program;
    programList.appendChild(p);
});


// Appointment Form
const appointmentForm = document.getElementById("appointmentForm");
const msg = document.getElementById("appointmentMsg");

appointmentForm.addEventListener("submit", function(e){
    e.preventDefault();
    msg.textContent = "Appointment successfully scheduled!";
    appointmentForm.reset();
});


// Health Records
const recordForm = document.getElementById("recordForm");
const recordList = document.getElementById("recordList");

recordForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const condition = document.getElementById("condition").value;

    const li = document.createElement("li");
    li.textContent = `${name} - Age ${age} - Condition: ${condition}`;

    recordList.appendChild(li);

    recordForm.reset();
});