package com.akhil.studentmanagement.student_management_system.Repository;


import com.akhil.studentmanagement.student_management_system.Model.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {}
