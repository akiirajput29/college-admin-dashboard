package com.akhil.studentmanagement.student_management_system.Controller;

import com.akhil.studentmanagement.student_management_system.Model.Department;
import com.akhil.studentmanagement.student_management_system.Services.DepartmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "http://localhost:3000") // allow Next.js dev server
public class DepartmentController {

    private final DepartmentService departmentService;

    public DepartmentController(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    // Add department (manual id) and link to student
    // POST /api/departments?studentId=123
    // body: { "id": 10, "name": "CSE" }
    @PostMapping
    public ResponseEntity<?> addDepartment(@RequestParam Long studentId, @RequestBody Department department) {
        try {
            Department saved = departmentService.addDepartment(studentId, department);
            return ResponseEntity.ok(saved);
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // Update department by id
    // PUT /api/departments/{id}
    // body: { "name": "New Name" }
    @PutMapping("/{id}")
    public ResponseEntity<?> updateDepartment(@PathVariable Long id, @RequestBody Department department) {
        try {
            Department updated = departmentService.updateDepartment(id, department);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // Delete department
    // DELETE /api/departments/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDepartment(@PathVariable Long id) {
        try {
            departmentService.deleteDepartment(id);
            return ResponseEntity.ok("Deleted");
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // View all departments
    // GET /api/departments
    @GetMapping
    public ResponseEntity<List<Department>> getAllDepartments() {
        return ResponseEntity.ok(departmentService.getAllDepartments());
    }

    // View departments by student (optional)
    // GET /api/departments/student/{studentId}
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Department>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(departmentService.getByStudent(studentId));
    }
}
