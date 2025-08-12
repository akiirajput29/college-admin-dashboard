package com.akhil.studentmanagement.student_management_system.Repository;


import com.akhil.studentmanagement.student_management_system.Model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, String> {}
