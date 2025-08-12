package com.akhil.studentmanagement.student_management_system.Services;

import com.akhil.studentmanagement.student_management_system.Model.Department;
import com.akhil.studentmanagement.student_management_system.Model.Student;
import com.akhil.studentmanagement.student_management_system.Repository.DepartmentRepository;
import com.akhil.studentmanagement.student_management_system.Repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final StudentRepository studentRepository;

    public DepartmentService(DepartmentRepository departmentRepository,
                             StudentRepository studentRepository) {
        this.departmentRepository = departmentRepository;
        this.studentRepository = studentRepository;
    }

    public Department addDepartment(Long studentId, Department department) {
        Optional<Student> st = studentRepository.findById(studentId);
        if (!st.isPresent()) {
            throw new RuntimeException("Student not found with id: " + studentId);
        }
        if (departmentRepository.existsById(department.getId())) {
            throw new RuntimeException("Department id already exists: " + department.getId());
        }
        department.setStudent(st.get());
        return departmentRepository.save(department);
    }

    public Department updateDepartment(Long id, Department updated) {
        Department d = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + id));
        if (updated.getName() != null) d.setName(updated.getName());
        return departmentRepository.save(d);
    }

    public void deleteDepartment(Long id) {
        if (!departmentRepository.existsById(id)) {
            throw new RuntimeException("Department not found with id: " + id);
        }
        departmentRepository.deleteById(id);
    }

    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    public List<Department> getByStudent(Long studentId) {
        return departmentRepository.findByStudentId(studentId);
    }
}
