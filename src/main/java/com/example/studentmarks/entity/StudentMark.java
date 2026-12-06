package com.example.studentmarks.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
@Entity @Table(name="StudentMarks")
public class StudentMark {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) @Column(name="StudentID")
 public Integer studentId;
 @NotBlank @Size(max=20) @Pattern(regexp="[A-Za-z0-9]+") @Column(name="USN",nullable=false,length=20) public String usn;
 @NotBlank @Size(max=100) @Pattern(regexp="[A-Za-z ]+") @Column(name="StudentName",nullable=false,length=100) public String studentName;
 @NotBlank @Size(max=50) @Column(name="Subject",nullable=false,length=50) public String subject;
 @NotNull @Min(0) @Max(100) @Column(name="Marks",nullable=false) public Integer marks;
 @NotNull @PastOrPresent @Column(name="ExamDate",nullable=false) public LocalDate examDate;
}
