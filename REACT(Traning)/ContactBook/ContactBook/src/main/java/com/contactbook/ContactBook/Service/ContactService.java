package com.contactbook.ContactBook.Service;

import java.util.List;

import com.contactbook.ContactBook.Entity.Contact;

public interface ContactService {


    Contact saveContact(Contact contact);

    List<Contact> getAllContacts();

    Contact getContactById(Long id);

    Contact updateContact(Long id, Contact contact);

    void deleteContact(Long id);

    List<Contact> searchContacts(String name);
    
}
