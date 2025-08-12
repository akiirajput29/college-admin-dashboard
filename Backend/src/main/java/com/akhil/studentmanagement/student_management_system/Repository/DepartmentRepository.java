package com.akhil.studentmanagement.student_management_system.Repository;

import com.akhil.studentmanagement.student_management_system.Model.Department;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
    List<Department> findByStudentId(Long studentId);
}
