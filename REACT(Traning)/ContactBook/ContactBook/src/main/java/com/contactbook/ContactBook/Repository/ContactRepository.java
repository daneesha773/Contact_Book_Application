package com.contactbook.ContactBook.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.contactbook.ContactBook.Entity.Contact;

public interface ContactRepository extends JpaRepository<Contact, Long>{

    List<Contact> findByNameContainingIgnoreCase(String name);
}
