package com.example.bibliotheque.controller;
import java.util.*;
import com.example.bibliotheque.model.*;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;
import com.example.bibliotheque.service.BookService;
import org.springframework.http.*;

@CrossOrigin(origins="http://localhost:5173")

@RestController
public class BookController {
private final BookService bookservice;
public BookController(BookService bookservice) {
	this.bookservice=bookservice;
}
@PostMapping("/addBook")
public String addbook(@RequestParam String title,@RequestParam String author,@RequestParam String genre,@RequestParam String imgUrl ,@RequestParam int Quantity,@RequestParam double Price) {
	String reponse=bookservice.addBook(title, author, genre, imgUrl, Quantity, Price);
	return reponse;
}
@GetMapping("/affichetoutlivre")
public List<Book> afficheBooks(){
	return bookservice.getAllBooks();
}
@DeleteMapping("/deleteBook/{id}")
public ResponseEntity<String> deleteBook(@PathVariable Long id) {
    try {
        bookservice.deleteBook(id);
        return ResponseEntity.ok("Book deleted successfully");
    } catch (RuntimeException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
}

@PutMapping("/updateBook/{id}")
public ResponseEntity<?> updateBook(@PathVariable Long id, @RequestBody Book updatedBook) {
    try {
        Book saved = bookservice.updateBook(id, updatedBook);
        return ResponseEntity.ok(saved);
    } catch (RuntimeException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
}

}
