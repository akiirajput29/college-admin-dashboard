package com.akhil.studentmanagement.student_management_system.Repository;


import com.akhil.studentmanagement.student_management_system.Model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {}

