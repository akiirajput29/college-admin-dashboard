package com.akhil.studentmanagement.student_management_system.Services;

import com.akhil.studentmanagement.student_management_system.Model.Teacher;
import com.akhil.studentmanagement.student_management_system.Repository.TeacherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TeacherService {
    @Autowired
    private TeacherRepository teacherRepository;
    public List<Teacher> getAllTeachers(){
        return teacherRepository.findAll();
    }
    public Teacher getTeacherbyID(Long id){
        return teacherRepository.findById(id).orElse(null);
    }
    public Teacher saveTeacher(Teacher teacher){
        return teacherRepository.save(teacher);
    }
    public void deleteTeacher(Long id){
        teacherRepository.deleteById(id);
    }
    public Teacher updateTeacher(Long id, Teacher updatedTeacher){
        Teacher existingTeacher = teacherRepository.findById(id).orElse(null);
        existingTeacher.setName(updatedTeacher.getName());
        return teacherRepository.save(existingTeacher);
    }

}
