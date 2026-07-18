import React from "react";

function ContactList({ contacts, deleteContact, setEditContact }) {

    return (

        <div className="table-card">

            <h2>Contact List</h2>

            <table>

                <thead>

                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>

                </thead>

                <tbody>

                    {contacts.map((contact) => (

                        <tr key={contact.id}>

                            <td>{contact.name}</td>
                            <td>{contact.phone}</td>
                            <td>{contact.email}</td>
                            <td>{contact.address}</td>

                            <td>

                                <button
                                    className="edit-btn"
                                    onClick={() => setEditContact(contact)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => deleteContact(contact.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );
}

export default ContactList;