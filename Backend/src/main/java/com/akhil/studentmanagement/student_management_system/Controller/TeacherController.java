package com.akhil.studentmanagement.student_management_system.Controller;

import com.akhil.studentmanagement.student_management_system.Model.Teacher;
import com.akhil.studentmanagement.student_management_system.Services.TeacherService;
//import com.sun.media.sound.MidiUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/api/teacher")
public class TeacherController {
    @Autowired
    private TeacherService teacherService;

    @GetMapping
    public List<Teacher> getAllTeacher(){
        return teacherService.getAllTeachers();
    }

    @GetMapping("/{id}")
    public Teacher getTeacherbyID(@PathVariable Long id){
        return teacherService.getTeacherbyID(id);
    }

    @PostMapping
    public Teacher createTeacher(@RequestBody Teacher teacher){
        return teacherService.saveTeacher(teacher);
    }
    @DeleteMapping("/{id}")
    public void deleteTeacher(@PathVariable Long id){
        teacherService.deleteTeacher(id);
    }

    @PutMapping("/{id}")
    public Teacher updateTeacher(@PathVariable Long id, @RequestBody Teacher teacherDetails){
        return teacherService.updateTeacher(id, teacherDetails);
    }
}
