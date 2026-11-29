package com.example.studentmarks.controller;
import com.example.studentmarks.dto.StudentMarkDTO;
import com.example.studentmarks.service.MarkService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.List;
@RestController @RequestMapping("/api/v1/marks")
public class MarkController {
 private final MarkService service;
 public MarkController(MarkService service){this.service=service;}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public StudentMarkDTO add(@Valid @RequestBody StudentMarkDTO d){return service.add(d);}
 @GetMapping public List<StudentMarkDTO> all(){return service.all();}
 @GetMapping("/{studentId}") public StudentMarkDTO get(@PathVariable Integer studentId){return service.get(studentId);}
 @PutMapping("/{studentId}") public StudentMarkDTO update(@PathVariable Integer studentId,@Valid @RequestBody StudentMarkDTO d){return service.update(studentId,d);}
 @DeleteMapping("/{studentId}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Integer studentId){service.delete(studentId);}
 @GetMapping("/reports/threshold") public List<StudentMarkDTO> threshold(@RequestParam Integer minMarks){return service.threshold(minMarks);}
 @GetMapping("/reports/subject") public List<StudentMarkDTO> subject(@RequestParam String subject){return service.subject(subject);}
 @GetMapping("/reports/top") public List<StudentMarkDTO> top(@RequestParam Integer limit){return service.top(limit);}
}
