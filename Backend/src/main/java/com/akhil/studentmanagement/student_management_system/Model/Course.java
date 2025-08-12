package com.akhil.studentmanagement.student_management_system.Model;

import jakarta.persistence.*;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @Column(name = "course_id", nullable = false)
    private String courseId; // Alphanumeric, so String type

    @Column(name = "course_name", nullable = false)
    private String courseName;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "department_id", nullable = false)
    private Long departmentId;

    public Course() {}

    public Course(String courseId, String courseName, Long studentId, Long departmentId) {
        this.courseId = courseId;
        this.courseName = courseName;
        this.studentId = studentId;
        this.departmentId = departmentId;
    }

    // Getters and Setters
    public String getCourseId() {
        return courseId;
    }
    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getCourseName() {
        return courseName;
    }
    public void setCourseName(String courseName) {
        this.courseName = courseName;
    }

    public Long getStudentId() {
        return studentId;
    }
    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public Long getDepartmentId() {
        return departmentId;
    }
    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }
}
