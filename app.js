const learners = [
    {
        name: "Ada Testperson",
        contact: "07000000001",
        status: "Active"
    },
    {
        name: "Bayo Sample",
        contact: "07000000002",
        status: "Started"
    },
     { 
        name: "Chioma Demo", 
        contact: "07000000003", 
        status: "Active"
    },
     { 
        name: "Dayo Example", 
        contact: "07000000004", 
        status: "Dropped"
     },
     { 
        name: "Emeka Placeholder", 
        contact: "07000000005",
        status: "Signed up"
     },
     { 
        name: "Funmi Mockdata", 
        contact: "07000000006", 
        status: "Active"
     }

]

const form = document.querySelector("#learner-form");
const messageE1 = document.querySelector("#form-message");
const rowsE1 = document.querySelector("#learner-rows");

function makeRow(learner) {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const contactCell = document.createElement("td");
    const statusCell = document.createElement("td");

    nameCell.textContent = learner.name;
    contactCell.textContent = learner.contact;
    statusCell.textContent = learner.status;

    row.appendChild(nameCell);
    row.appendChild(contactCell);
    row.appendChild(statusCell);

    return row;
}

function populateTable() {
    const rows = learners.map(makeRow);
    rowsE1.replaceChildren(...rows);
}

function showMessage(text, type) {
    messageE1.textContent = text;
    messageE1.className = "message " + type;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const nameInput = document.querySelector("#name");
    const contactInput = document.querySelector("#contact");
    const statusInput = document.querySelector("#status");

    if (nameInput.value === "") {
        showMessage("Please enter a name.");
        nameInput.focus();
        return;
    }

    const newLearner = {
        name: nameInput.value,
        contact: contactInput.value,
        status: statusInput.value
    };

    learners.push(newLearner);
    populateTable();

    // Reset the form
    form.reset();
    form.querySelector("#name").focus();

    showMessage(`${newLearner.name} added successfully.`, "success");
});

populateTable();