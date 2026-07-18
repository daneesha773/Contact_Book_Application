import { useState, useEffect } from "react";

function ContactForm({ addContact, updateContact, editing }) {

    const [contact, setContact] = useState({
        name: "",
        phone: "",
        email: "",
        address: ""
    });

    useEffect(() => {

        if (editing) {
            setContact(editing);
        } else {
            setContact({
                name: "",
                phone: "",
                email: "",
                address: ""
            });
        }

    }, [editing]);

    const handleChange = (e) => {

        setContact({
            ...contact,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (editing) {

            updateContact(contact);

        } else {

            addContact(contact);

        }

        setContact({
            name: "",
            phone: "",
            email: "",
            address: ""
        });

    };

    return (

        <form className="form" onSubmit={handleSubmit}>

            <input
                type="text"
                name="name"
                placeholder="👤 Full Name"
                value={contact.name}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="phone"
                placeholder="📞 Phone Number"
                value={contact.phone}
                onChange={handleChange}
                required
            />

            <input
                type="email"
                name="email"
                placeholder="📧 Email"
                value={contact.email}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="address"
                placeholder="🏠 Address"
                value={contact.address}
                onChange={handleChange}
                required
            />

            <button className="save-btn" type="submit">

                {editing ? "Update Contact" : "Save Contact"}

            </button>

        </form>

    );

}

export default ContactForm;