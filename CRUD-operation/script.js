
// 1. Data Structure
let data = JSON.parse(localStorage.getItem("users")) || [];


// 2. Reading Data
function readAll() {

    let tableData = document.querySelector("#tableData");

    let elements = "";

    data.forEach((record) => {

        elements += `
            <tr>
                <td>${record.id}</td>
                <td>${record.name}</td>
                <td>${record.email}</td>

                <td>
                    <button class="edit-btn"
                        onclick="editRecord(${record.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteRecord(${record.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    tableData.innerHTML = elements;

    // Save data in Local Storage
    localStorage.setItem("users", JSON.stringify(data));
}


// 3. Creating Records
document.querySelector("#createForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.querySelector("#name").value;
        let email = document.querySelector("#email").value;

        let newObject = {
            id: Date.now(),
            name: name,
            email: email
        };

        data.push(newObject);

        readAll();

        this.reset();
    });


// 4. Updating Records - Edit Function
function editRecord(id) {

    let record = data.find((item) => item.id === id);

    if (!record) return;

    document.querySelector("#createForm").hidden = true;
    document.querySelector("#updateForm").hidden = false;

    document.querySelector("#updateId").value = record.id;
    document.querySelector("#updateName").value = record.name;
    document.querySelector("#updateEmail").value = record.email;

}


// Updating the selected record
document.querySelector("#updateForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let id = Number(document.querySelector("#updateId").value);

        let name = document.querySelector("#updateName").value;
        let email = document.querySelector("#updateEmail").value;

        let index = data.findIndex((item) => item.id === id);

        if (index !== -1) {

            data[index] = {
                id: id,
                name: name,
                email: email
            };

        }

        readAll();

        this.reset();

        this.hidden = true;
        document.querySelector("#createForm").hidden = false;

    });


// Cancel Update
document.querySelector("#cancelUpdate")
    .addEventListener("click", function() {

        document.querySelector("#updateForm").reset();

        document.querySelector("#updateForm").hidden = true;
        document.querySelector("#createForm").hidden = false;

    });


// 5. Deleting Records
function deleteRecord(id) {

    data = data.filter((record) => {
        return record.id !== id;
    });

    readAll();

}


// Display records when the page loads
readAll();
