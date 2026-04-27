package com.example.bibliotheque.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.bibliotheque.model.*;
import java.util.*;

public interface BookRepository extends JpaRepository<Book,Long>{
        public Book findByTitleAndAuthorAndGenreAndQuantityAndPrice(String title,String author,String genre,int Quantity,double Price);
        public List<Book> findByTitleContaining(String title);
        public List<Book> findByAuthorContaining(String author);
        public List<Book> findByGenre(String genre);
        
        
}
