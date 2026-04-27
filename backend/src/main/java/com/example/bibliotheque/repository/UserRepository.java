package com.example.bibliotheque.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.bibliotheque.model.*;
import java.util.*;

public interface UserRepository extends JpaRepository<User,Long>{
	Optional<User> findByUsername(String username);
	
	User findByUsernameAndPassword(String username,String password);
}
