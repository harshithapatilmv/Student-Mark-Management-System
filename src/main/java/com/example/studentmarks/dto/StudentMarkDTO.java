package com.example.studentmarks.dto;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
public record StudentMarkDTO(Integer studentId,
 @NotBlank @Size(max=20) @Pattern(regexp="[A-Za-z0-9]+") String usn,
 @NotBlank @Size(max=100) @Pattern(regexp="[A-Za-z ]+") String studentName,
 @NotBlank @Size(max=50) String subject,
 @NotNull @Min(0) @Max(100) Integer marks,
 @NotNull @PastOrPresent LocalDate examDate) {}
