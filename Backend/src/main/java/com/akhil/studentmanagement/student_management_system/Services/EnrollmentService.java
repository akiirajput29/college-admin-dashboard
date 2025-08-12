package com.akhil.studentmanagement.student_management_system.Services;

import com.akhil.studentmanagement.student_management_system.Model.Course;
import com.akhil.studentmanagement.student_management_system.Model.Enrollment;
import com.akhil.studentmanagement.student_management_system.Model.Student;
import com.akhil.studentmanagement.student_management_system.Repository.CourseRepository;
import com.akhil.studentmanagement.student_management_system.Repository.EnrollmentRepository;
import com.akhil.studentmanagement.student_management_system.Repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EnrollmentService {
    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CourseRepository courseRepository;

    public List<Enrollment> getAllEnrollments(){
     return enrollmentRepository.findAll();
    }
    public Enrollment getEnrollmentbyID(Long id){
        return enrollmentRepository.findById(id).orElse(null);
    }
    public Enrollment saveEnrollment(Enrollment enrollment){
        Long studentId = enrollment.getStudent().getId();
        Long courseId = Long.valueOf(enrollment.getCourse().getCourseId());

        Student student = studentRepository.findById(studentId).orElseThrow(()-> new RuntimeException("Student Not found"));
        Course course = courseRepository.findById(String.valueOf(courseId)).orElseThrow(()-> new RuntimeException("Course not found"));

        enrollment.setCourse(course);
        enrollment.setStudent(student);
        return enrollmentRepository.save(enrollment);
    }
    public void deleteEnrollment(Long id){
        enrollmentRepository.deleteById(id);
    }

    public Enrollment updateEnrollment(Long id, Enrollment updatedEnrollment){
        Enrollment existingEnrollment = enrollmentRepository.findById(id).orElseThrow(()-> new RuntimeException("Enrollment not found with id "+id));
        Long studentId = updatedEnrollment.getStudent().getId();
        Long courseId = Long.valueOf(updatedEnrollment.getCourse().getCourseId());

        Student student = studentRepository.findById(studentId).orElseThrow(()-> new RuntimeException("Student Not found with id "+ id));
        Course course = courseRepository.findById(String.valueOf(courseId)).orElseThrow(()-> new RuntimeException("Course not foubd with the id "+id));

        existingEnrollment.setStudent(student);
        existingEnrollment.setCourse(course);
        return enrollmentRepository.save(existingEnrollment);
    }
}
