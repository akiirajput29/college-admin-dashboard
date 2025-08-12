package com.akhil.studentmanagement.student_management_system.Controller;

import com.akhil.studentmanagement.student_management_system.Model.Student;
import com.akhil.studentmanagement.student_management_system.Model.Teacher;
import com.akhil.studentmanagement.student_management_system.Services.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {
    @Autowired
    private StudentService studentService;

    @GetMapping
    public List<Student> getAllStudents(){
        return studentService.getAllStudents();
    }
    @GetMapping("/{id}")
    public Student getStudentbyID(@PathVariable Long id){
        return studentService.getStudentbyID(id);
    }
    @PostMapping
    public Student createStudent(@RequestBody Student student){
        System.out.println("Received Student: "+ student.getName());
        return studentService.saveStudent(student);
    }

    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable Long id){
        studentService.deleteStudent(id);
    }

    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable Long id, @RequestBody Student studentDetails){
        return studentService.updateStudent(id, studentDetails);
    }
}
