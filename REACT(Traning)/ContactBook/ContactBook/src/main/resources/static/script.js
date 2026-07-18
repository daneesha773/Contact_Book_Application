const url = "http://localhost:8080/contacts";

window.onload = function () {
    document.getElementById("contactSection").style.display = "none";
};

function saveContact() {

    const contact = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value
    };

    if (
        contact.name === "" ||
        contact.phone === "" ||
        contact.email === "" ||
        contact.address === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    fetch(url + "/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(contact)
    })
  .then(response => {
    if (!response.ok) {
        throw new Error("Failed to save contact");
    }

    alert("Contact Saved Successfully!");

    clearForm();

    loadContacts();
})
.catch(error => {
    console.log(error);
});
}
function loadContacts() {

    fetch(url + "/get")
        .then(response => response.json())
        .then(data => {

            let rows = "";

            data.forEach(c => {

                rows += `
                <tr>

                    <td>${c.name}</td>

                    <td>${c.phone}</td>

                    <td>${c.email}</td>

                    <td>${c.address}</td>

                    <td>

                        <button class="edit"
                        onclick="editContact(${c.id})">
                        Edit
                        </button>

                        <button class="delete"
                        onclick="deleteContact(${c.id})">
                        Delete
                        </button>

                    </td>

                </tr>
                `;
            });

            document.getElementById("contactList").innerHTML = rows;

        })
        .catch(error => console.log(error));

}

function showContacts() {

    document.getElementById("headerSection").style.display = "none";

    document.getElementById("formSection").style.display = "none";

    document.querySelector(".view-btn").style.display = "none";

    document.getElementById("contactSection").style.display = "block";

    loadContacts();
}

// Search Contact
function searchContact() {

    let name = document.getElementById("search").value.trim();

    // Show the contact list when searching
    document.getElementById("contactSection").style.display = "block";

    // If search box is empty, load all contacts
    if (name === "") {
        document.getElementById("contactList").innerHTML = "";

    document.getElementById("contactSection").style.display = "none";

    return;
    }

    fetch(url + "/search?name=" + encodeURIComponent(name))
        .then(response => response.json())
        .then(data => {

            let rows = "";

            data.forEach(c => {

                rows += `
                <tr>
                    <td>${c.name}</td>
                    <td>${c.phone}</td>
                    <td>${c.email}</td>
                    <td>${c.address}</td>
                    <td>
                        <button class="edit" onclick="editContact(${c.id})">
                            Edit
                        </button>

                        <button class="delete" onclick="deleteContact(${c.id})">
                            Delete
                        </button>+
                    </td>
                </tr>
                `;
            });

            if (rows === "") {
                rows = `
                <tr>
                    <td colspan="5">No contacts found.</td>
                </tr>`;
            }

            document.getElementById("contactList").innerHTML = rows;
        })
        .catch(error => console.log(error));
}



// Delete Contact
function deleteContact(id) {

    if (!confirm("Are you sure you want to delete this contact?")) {
        return;
    }

    fetch(url + "/" + id, {
        method: "DELETE"
    })
    .then(() => {

        alert("Contact Deleted Successfully!");

        loadContacts();

    })
    .catch(error => {

        console.log(error);

    });

}

function editContact(id) {

    fetch(url + "/" + id)

        .then(response => response.json())

        .then(contact => {

            document.getElementById("name").value = contact.name;
            document.getElementById("phone").value = contact.phone;
            document.getElementById("email").value = contact.email;
            document.getElementById("address").value = contact.address;

            const btn = document.querySelector(".save-btn");

            btn.innerHTML = "Update Contact";

            btn.onclick = function () {
                updateContact(id);
            };

        });

}



// Update Contact
function updateContact(id) {

    alert("Update function called");

    const contact = {

        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value

    };

    fetch(url + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(contact)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Update failed");
        }

        return response.json();

    })

    .then(() => {

        alert("Contact Updated Successfully!");

        clearForm();

        loadContacts();

        const btn = document.querySelector(".save-btn");

        btn.innerHTML = "Save Contact";

        btn.onclick = saveContact;

    })

    .catch(error => {

        console.log(error);

        alert("Error updating contact.");

    });

}



// Clear Form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
    document.getElementById("address").value = "";

}