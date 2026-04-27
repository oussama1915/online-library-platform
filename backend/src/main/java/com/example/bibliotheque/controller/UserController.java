package com.example.bibliotheque.controller;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;
import com.example.bibliotheque.service.UserService;
import org.springframework.http.*;
import com.example.bibliotheque.model.*;
@CrossOrigin(origins="http://localhost:5173")
@RestController
public class UserController {
private final UserService userservice;
 public UserController(UserService userservice) {
	this.userservice=userservice;
}
@PostMapping("/addUser")
public String adduser(@RequestParam String username,@RequestParam String password) {
	String reponse=userservice.addUser(username, password);
	return reponse;
}
@GetMapping("/verLogin")
public String LoginVerif(@RequestParam String username,@RequestParam String password) {
	String reponse=userservice.LoginVerification(username, password);
	return reponse;
}
@GetMapping("/getUserId")
public ResponseEntity<?> getUserId(@RequestParam String username) {
    try {
        User user = userservice.findByUsername(username);
        return ResponseEntity.ok(user.getId());
    } catch (RuntimeException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
    }
}

}
