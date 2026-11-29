package com.example.studentmarks.dto;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
public record StudentMarkDTO(Integer studentId,
 @NotBlank @Size(max=100) String studentName,
 @NotBlank @Size(max=50) String subject,
 @NotNull @Min(0) @Max(100) Integer marks,
 @NotNull @PastOrPresent LocalDate examDate) {}
