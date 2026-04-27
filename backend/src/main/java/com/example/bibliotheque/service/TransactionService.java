package com.example.bibliotheque.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.bibliotheque.repository.*;
import com.example.bibliotheque.model.*;
import java.time.LocalDate;
import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final BookService bookService;
    private final UserService userService;

   
    public TransactionService(TransactionRepository transactionRepository,
                              BookService bookService,
                              UserService userService) {
        this.transactionRepository = transactionRepository;
        this.bookService = bookService;
        this.userService = userService;
    }

    @Transactional
    public String borrowBook(Long userId, Long bookId) {
        Book book = bookService.getBookById(bookId);
        if (book.getQuantity() <= 0) {
            return "Book not available";
        }

        // Decrease stock
        book.setQuantity(book.getQuantity() - 1);
        bookService.updateBook(bookId, book);

        // Create transaction
        Transaction transaction = new Transaction();
        transaction.setUser(userService.getUserById(userId));
        transaction.setBook(book);
        transaction.setDate(LocalDate.now());
        transaction.setType("BORROW");
        transaction.setQuantity(1);
        transaction.setReturned(false);
        transaction.setDueDate(LocalDate.now().plusDays(14));

        transactionRepository.save(transaction);
        return "Book borrowed successfully";
    }

    @Transactional
    public String buyBook(Long userId, Long bookId, int quantity) {
        Book book = bookService.getBookById(bookId);
        if (book.getQuantity() < quantity) {
            return "Insufficient stock";
        }

        // Decrease stock
        book.setQuantity(book.getQuantity() - quantity);
        bookService.updateBook(bookId, book);

        // Create transaction
        Transaction transaction = new Transaction();
        transaction.setUser(userService.getUserById(userId));
        transaction.setBook(book);
        transaction.setDate(LocalDate.now());
        transaction.setType("BUY");
        transaction.setQuantity(quantity);
        transaction.setReturned(false); // not used for buy
        transaction.setDueDate(null);

        transactionRepository.save(transaction);
        return "Book purchased successfully";
    }

    // Get all transactions for a user
    public List<Transaction> getUserTransactions(Long userId) {
        User user = userService.getUserById(userId);
        return transactionRepository.findByUser(user);
    }

    // Return a borrowed book
    @Transactional
    public String returnBook(Long transactionId) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        if (!"BORROW".equals(transaction.getType())) {
            return "Not a borrow transaction";
        }
        if (transaction.isReturned()) {
            return "Book already returned";
        }
        // Increase stock
        Book book = transaction.getBook();
        book.setQuantity(book.getQuantity() + transaction.getQuantity());
        bookService.updateBook(book.getId(), book);

        transaction.setReturned(true);
        transactionRepository.save(transaction);
        return "Book returned successfully";
    }
}