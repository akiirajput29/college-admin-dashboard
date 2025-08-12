package com.akhil.studentmanagement.student_management_system.Controller;

import com.akhil.studentmanagement.student_management_system.Model.Attendance;
import com.akhil.studentmanagement.student_management_system.Services.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {
    @Autowired
    private AttendanceService attendanceService;

    @GetMapping
    public List<Attendance> getAllAttendance(){
        return attendanceService.getAttendance();
    }

    @GetMapping("/{id}")
    public Attendance getAttendancebyID(@PathVariable Long id){
        return attendanceService.getAttendancebyID(id);
    }

    @PostMapping
    public Attendance createAttendance(@RequestBody Attendance attendance){
        return attendanceService.saveAttendance(attendance);
    }

    @DeleteMapping("/{id}")
    public void deleteAttendance(@PathVariable Long id){
        attendanceService.deleteAttendance(id);
    }

    @PutMapping("/{id}")
    public Attendance updateAttendance(@PathVariable Long id, @RequestBody Attendance attendanceDetail){
        return attendanceService.updateAttendance(id, attendanceDetail);
    }
}
