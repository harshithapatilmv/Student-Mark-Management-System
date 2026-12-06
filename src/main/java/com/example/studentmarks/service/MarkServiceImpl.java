package com.example.studentmarks.service;
import com.example.studentmarks.dto.StudentMarkDTO;
import com.example.studentmarks.entity.StudentMark;
import com.example.studentmarks.repository.MarkRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.List;
@Service @Transactional(readOnly=true)
public class MarkServiceImpl implements MarkService {
 private final MarkRepository repo;
 public MarkServiceImpl(MarkRepository repo){this.repo=repo;}
 private StudentMark find(Integer id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Record not found"));}
 private StudentMarkDTO dto(StudentMark e){return new StudentMarkDTO(e.studentId,e.usn,e.studentName,e.subject,e.marks,e.examDate);}
 private List<StudentMarkDTO> map(List<StudentMark> rows){return rows.stream().map(this::dto).toList();}
 private StudentMark fill(StudentMark e,StudentMarkDTO d){
 if(d.marks()==null||d.marks()<0||d.marks()>100||d.subject()==null||d.subject().isBlank()) throw new IllegalArgumentException("Marks must be 0–100 and subject is required");
 e.usn=d.usn().trim().toUpperCase(java.util.Locale.ROOT); e.studentName=d.studentName().trim(); e.subject=d.subject().trim(); e.marks=d.marks(); e.examDate=d.examDate(); return e;}
 @Transactional public StudentMarkDTO add(StudentMarkDTO d){return dto(repo.save(fill(new StudentMark(),d)));}
 public List<StudentMarkDTO> all(){return map(repo.findAll());}
 public StudentMarkDTO get(Integer id){return dto(find(id));}
 @Transactional public StudentMarkDTO update(Integer id,StudentMarkDTO d){return dto(repo.save(fill(find(id),d)));}
 @Transactional public void delete(Integer id){repo.delete(find(id));}
 public List<StudentMarkDTO> threshold(Integer n){if(n<0||n>100)throw new IllegalArgumentException("Minimum marks must be 0–100");return map(repo.findByMarksGreaterThanEqual(n));}
 public List<StudentMarkDTO> subject(String s){if(s.isBlank())throw new IllegalArgumentException("Subject is required");return map(repo.findBySubjectIgnoreCase(s.trim()));}
 public List<StudentMarkDTO> top(Integer n){if(n<1||n>1000)throw new IllegalArgumentException("Limit must be 1–1000");return map(repo.findAllByOrderByMarksDescStudentIdAsc(PageRequest.of(0,n)));}
}
