import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import SearchBar from "../components/SearchBar";
import ContactList from "../components/ContactList";

function ContactListPage() {

    const navigate = useNavigate();

    const [contacts, setContacts] = useState([]);
    const [editContact, setEditContact] = useState(null);

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            const response = await api.get("/get");
            setContacts(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const searchContact = async (name) => {
        if (name.trim() === "") {
            loadContacts();
            return;
        }

        try {
            const response = await api.get("/search?name=" + name);
            setContacts(response.data);
        } catch (error) {
            console.log(error);
        }
    };

   const deleteContact = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this contact?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        await api.delete("/" + id);

        alert("Contact Deleted Successfully");

        loadContacts();

    } catch (error) {
        console.log(error);
        alert("Failed to delete contact");
    }

};

    const updateContact = async () => {
        try {
            await api.put("/update/" + editContact.id, editContact);

            alert("Contact Updated Successfully");

            setEditContact(null);

            loadContacts();

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container">

            <div className="header">

                <button
                    className="back-btn"
                    onClick={() => navigate("/")}
                >
                    ⬅ Back
                </button>

                <h1 className="title">
                    📋 Contact List
                </h1>

            </div>

            <SearchBar searchContact={searchContact} />

            <ContactList
                contacts={contacts}
                deleteContact={deleteContact}
                setEditContact={setEditContact}
            />

            {editContact && (

                <div className="edit-box">

                    <h2>Edit Contact</h2>

                    <input
                        value={editContact.name}
                        onChange={(e) =>
                            setEditContact({
                                ...editContact,
                                name: e.target.value
                            })
                        }
                    />

                    <input
                        value={editContact.phone}
                        onChange={(e) =>
                            setEditContact({
                                ...editContact,
                                phone: e.target.value
                            })
                        }
                    />

                    <input
                        value={editContact.email}
                        onChange={(e) =>
                            setEditContact({
                                ...editContact,
                                email: e.target.value
                            })
                        }
                    />

                    <input
                        value={editContact.address}
                        onChange={(e) =>
                            setEditContact({
                                ...editContact,
                                address: e.target.value
                            })
                        }
                    />

                    <button onClick={updateContact}>
                        Update
                    </button>

                    <button onClick={() => setEditContact(null)}>
                        Cancel
                    </button>

                </div>

            )}

        </div>
    );
}

export default ContactListPage;