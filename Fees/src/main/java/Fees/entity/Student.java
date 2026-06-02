package Fees.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String rollNumber;
    private String department;
    private String year;
    private String section;

    private Double totalFees;
    private Double paidFees;
    private Double remainingFees;

    private String paidDate;
    private String phoneNumber;
}