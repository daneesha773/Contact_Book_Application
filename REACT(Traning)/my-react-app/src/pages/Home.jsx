import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api";
import ContactForm from "../components/ContactForm";

function Home() {

    const navigate = useNavigate();
    const location = useLocation();

    const [editing, setEditing] = useState(
    location.state?.contact || null
);

    const addContact = async (contact) => {

        try {

            await api.post("/add", contact);

            alert("Contact Saved Successfully");

        } catch (error) {

            console.log(error);

        }

    };

    const updateContact = async (contact) => {

        try {

            await api.put("/" + contact.id, contact);

            setEditing(null);

            alert("Contact Updated Successfully");

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container">

            <h1 className="title">📒 Contact Book</h1>

            <ContactForm
                addContact={addContact}
                updateContact={updateContact}
                editing={editing}
            />

            <button
                className="view-btn"
                onClick={() => navigate("/contacts")}
            >
                📋 View Contact List
            </button>

        </div>

    );

}

export default Home;