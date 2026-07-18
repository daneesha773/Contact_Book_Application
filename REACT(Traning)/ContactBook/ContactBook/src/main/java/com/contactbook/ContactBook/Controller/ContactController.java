package com.contactbook.ContactBook.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.contactbook.ContactBook.Entity.Contact;
import com.contactbook.ContactBook.Service.ContactService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/contacts")
@CrossOrigin("*")
public class ContactController {

    private final ContactService service;

    public ContactController(ContactService service){
        this.service = service;

    }

    @PostMapping("/add")
    public Contact addContact(@RequestBody Contact contact) {
        
        return service.saveContact(contact);
    }

    @GetMapping("/get")
    public List<Contact> getContacts(){

        return service.getAllContacts();
    }


    @GetMapping("/search")
    public List<Contact> search(@RequestParam String name){

        return service.searchContacts(name);
    }

    @GetMapping("/{id}")
    public Contact getById(@PathVariable Long id){

        return service.getContactById(id);
    }

    @PutMapping("/update/{id}")
    public Contact update(
            @PathVariable Long id,
            @RequestBody Contact contact){

        return service.updateContact(id, contact);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id){

        service.deleteContact(id);

        return "Contact deleted successfully";
    }

    
}
