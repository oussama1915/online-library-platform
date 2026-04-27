package com.example.bibliotheque.model;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import lombok.*;
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter

@Entity
public class Book {
	  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
	    private String title;
	    private String author;
	    private String genre;
	    private String imgUrl;
	    private int quantity;
	    private double price;
	    
}
