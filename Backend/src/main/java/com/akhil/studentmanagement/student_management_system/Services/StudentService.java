package com.akhil.studentmanagement.student_management_system.Services;

import com.akhil.studentmanagement.student_management_system.Model.Student;
import com.akhil.studentmanagement.student_management_system.Model.Teacher;
import com.akhil.studentmanagement.student_management_system.Repository.StudentRepository;
import jakarta.persistence.Id;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;
    public List<Student> getAllStudents(){
        return studentRepository.findAll();
    }
    public Student getStudentbyID(Long id){
        return studentRepository.findById(id).orElse(null);
    }
    public Student saveStudent(Student student){
        return studentRepository.save(student);
    }
    public void deleteStudent(Long id){
        studentRepository.deleteById(id);
    }

    public Student updateStudent(Long id, Student updatedStudent){
        Student existingStudent = studentRepository.findById(id).orElse(null);
        if (existingStudent != null) {
            existingStudent.setName(updatedStudent.getName());
            existingStudent.setGender(updatedStudent.getGender());
            existingStudent.setAddress(updatedStudent.getAddress());
            existingStudent.setDate_of_birth(updatedStudent.getDate_of_birth());
            return studentRepository.save(existingStudent);
        }
        return null;
    }
}
