package com.example.studentmarks.exception;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.*;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import java.util.*;
@RestControllerAdvice
public class GlobalExceptionHandler {
 @ExceptionHandler(MethodArgumentNotValidException.class)
 public ResponseEntity<?> validation(MethodArgumentNotValidException e){
 Map<String,String> errors=new LinkedHashMap<>();
 e.getBindingResult().getFieldErrors().forEach(f->errors.put(f.getField(),f.getDefaultMessage()));
 return ResponseEntity.badRequest().body(Map.of("status",400,"message","Validation failed","errors",errors));}
 @ExceptionHandler(ResponseStatusException.class)
 public ResponseEntity<?> status(ResponseStatusException e){return ResponseEntity.status(e.getStatusCode()).body(Map.of("status",e.getStatusCode().value(),"message",e.getReason()));}
 @ExceptionHandler(IllegalArgumentException.class)
 public ResponseEntity<?> bad(IllegalArgumentException e){return ResponseEntity.badRequest().body(Map.of("status",400,"message",e.getMessage()));}
 @ExceptionHandler({HttpMessageNotReadableException.class,MethodArgumentTypeMismatchException.class,MissingServletRequestParameterException.class})
 public ResponseEntity<?> malformed(Exception e){return ResponseEntity.badRequest().body(Map.of("status",400,"message","Missing or invalid input value"));}
}
