package com.akhil.studentmanagement.student_management_system.Services;


import com.akhil.studentmanagement.student_management_system.Model.Course;
import com.akhil.studentmanagement.student_management_system.Repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public Course addCourse(Course course) {
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Optional<Course> getCourseById(String courseId) {
        return courseRepository.findById(courseId);
    }

    public Course updateCourse(String courseId, Course updatedCourse) {
        return courseRepository.findById(courseId)
                .map(existing -> {
                    existing.setCourseName(updatedCourse.getCourseName());
                    return courseRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Course not found"));
    }

    public void deleteCourse(String courseId) {
        courseRepository.deleteById(courseId);
    }
}
