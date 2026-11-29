package com.example.studentmarks.service;
import com.example.studentmarks.dto.StudentMarkDTO;
import java.util.List;
public interface MarkService {
 StudentMarkDTO add(StudentMarkDTO dto);
 List<StudentMarkDTO> all();
 StudentMarkDTO get(Integer id);
 StudentMarkDTO update(Integer id,StudentMarkDTO dto);
 void delete(Integer id);
 List<StudentMarkDTO> threshold(Integer minMarks);
 List<StudentMarkDTO> subject(String subject);
 List<StudentMarkDTO> top(Integer limit);
}
