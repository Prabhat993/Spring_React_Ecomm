package com.telusko.SpringEcommerce.model;


import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.sql.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
   private String name;
   private String description;
   private String brand;
   private BigDecimal price;
   private String category;
   @JsonFormat(shape=JsonFormat.Shape.STRING,pattern="dd-MM-yyyy")
   private Date releaseDate;
   private boolean productAvaiilabel;
   private int stockQuantity;

   private String imagename;
   private String imageType;

   @Lob
   private byte[] imageData;
public Product(int id){
    this.id=id;

   }

}
