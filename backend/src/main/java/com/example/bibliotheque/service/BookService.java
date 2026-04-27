package com.example.bibliotheque.service;
import org.springframework.stereotype.Service;
import com.example.bibliotheque.repository.BookRepository;
import com.example.bibliotheque.model.*;
import java.util.*;
@Service
public class BookService {
private final BookRepository bookrepository;
public BookService(BookRepository bookrepository) {
	this.bookrepository=bookrepository;
}
public String addBook(String title,String author,String genre,String imgUrl,int Quantity,double Price) {
	Book existingbook=bookrepository.findByTitleAndAuthorAndGenreAndQuantityAndPrice(title, author,genre,Quantity, Price);
	if(existingbook==null) {
		Book book=new Book();
		book.setTitle(title);
		book.setAuthor(author);
		book.setGenre(genre);
		book.setImgUrl(imgUrl);
		book.setPrice(Price);
		book.setQuantity(Quantity);
		bookrepository.save(book);
		return "book added ";
	}else {
		return "book already exist";
	}
}
public Book updateBook(Long id, Book newBook) {
    Book book = bookrepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Book not found"));

    book.setTitle(newBook.getTitle());
    book.setAuthor(newBook.getAuthor());
    book.setGenre(newBook.getGenre());
    book.setPrice(newBook.getPrice());
    book.setQuantity(newBook.getQuantity());
    book.setImgUrl(newBook.getImgUrl());

    return bookrepository.save(book);
}
public void deleteBook(Long id) {
    if (!bookrepository.existsById(id)) {
        throw new RuntimeException("Book not found");
    }
    bookrepository.deleteById(id);
}
public List<Book> searchByTitle(String title) {
    return bookrepository.findByTitleContaining(title);
}
public List<Book> searchByAuthor(String author) {
    return bookrepository.findByAuthorContaining(author);
}
public List<Book> getBooksByGenre(String genre) {
    return bookrepository.findByGenre(genre);
}
public Book getBookById(Long id) {
    return bookrepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Book not found"));
}
public List<Book> getAllBooks() {
    return bookrepository.findAll();
}
public boolean isAvailable(Long bookId) {
    Book book = getBookById(bookId);
    return book.getQuantity() > 0;
}

}
