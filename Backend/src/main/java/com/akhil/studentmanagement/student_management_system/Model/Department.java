package com.akhil.studentmanagement.student_management_system.Model;

import jakarta.persistence.*;

@Entity
@Table(name = "departments")
public class Department {

    @Id
    // Manual id: DO NOT use @GeneratedValue
    private Long id;

    private String name;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    public Department() {}

    public Department(Long id, String name, Student student) {
        this.id = id;
        this.name = name;
        this.student = student;
    }

    // getters / setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
}
