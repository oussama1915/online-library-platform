package com.example.bibliotheque.controller;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;
import com.example.bibliotheque.service.TransactionService;
import com.example.bibliotheque.model.*;
import java.util.*;
@CrossOrigin(origins="http://localhost:5173")
@RequestMapping("/api/transactions")
@RestController
public class TransactionController {
private final TransactionService transervice;
public TransactionController(TransactionService transervice) {
	this.transervice=transervice;
}
@PostMapping("/buy")
public String buyBook(@RequestParam Long userId, @RequestParam Long bookId, @RequestParam int quantity) {
    return transervice.buyBook(userId, bookId, quantity);
}

@PostMapping("/borrow")
public String borrowBook(@RequestParam Long userId, @RequestParam Long bookId) {
    return transervice.borrowBook(userId, bookId);
}

@GetMapping("/user/{userId}")
public List<Transaction> getUserTransactions(@PathVariable Long userId) {
    return transervice.getUserTransactions(userId);
}

@PostMapping("/return/{transactionId}")
public String returnBook(@PathVariable Long transactionId) {
    return transervice.returnBook(transactionId);
}
}


