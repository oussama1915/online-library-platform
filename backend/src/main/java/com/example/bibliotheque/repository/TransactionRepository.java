package com.example.bibliotheque.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.bibliotheque.model.*;
import java.util.*;

public interface TransactionRepository extends JpaRepository<Transaction,Long>{
	List<Transaction> findByUser(User user);
}
