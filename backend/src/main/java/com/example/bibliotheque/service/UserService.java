package com.example.bibliotheque.service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.bibliotheque.repository.*;
import com.example.bibliotheque.model.*;
import com.example.bibliotheque.service.*;
import java.time.*;
import java.util.*;
@Service
public class UserService {
private final UserRepository userrepository;
 private final PasswordEncoder passwordEncoder;
public UserService(UserRepository userrepository,PasswordEncoder passwordEncoder) {
	this.userrepository=userrepository;
	this.passwordEncoder = passwordEncoder;
}
 public String addUser(String username, String password) {

        Optional<User> existingUser = userrepository.findByUsername(username);

        if (existingUser.isPresent()) {
            return "User already exist";
        }

        User user = new User();
        user.setUsername(username);

        //  HASH PASSWORD HERE
        user.setPassword(passwordEncoder.encode(password));

        user.setRole("User");

        userrepository.save(user);

        return "User added";
    }

public User getUserById(Long id) {
	return userrepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));
}
public String LoginVerification(String username, String password) {

        Optional<User> existingUser = userrepository.findByUsername(username);

        if (existingUser.isEmpty()) {
            return "user don't exist";
        }

        User user = existingUser.get();

        //check the password
        if (passwordEncoder.matches(password, user.getPassword())) {
            return user.getRole();
        } else {
            return "wrong password";
        }
    }
public User findByUsername(String username) {
    return userrepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found"));
}
}
