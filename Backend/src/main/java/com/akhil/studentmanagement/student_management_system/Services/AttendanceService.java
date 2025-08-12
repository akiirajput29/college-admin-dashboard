package com.akhil.studentmanagement.student_management_system.Services;

import com.akhil.studentmanagement.student_management_system.Model.Attendance;
import com.akhil.studentmanagement.student_management_system.Repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {
    @Autowired
    private AttendanceRepository attendanceRepository;
    public List<Attendance> getAttendance(){
        return attendanceRepository.findAll();
    }
    public Attendance getAttendancebyID(Long id){
        return attendanceRepository.findById(id).orElse(null);
    }
    public Attendance saveAttendance(Attendance attendance){
        return attendanceRepository.save(attendance);
    }
    public void deleteAttendance(Long id){
        attendanceRepository.deleteById(id);
    }

    public Attendance updateAttendance(Long id, Attendance updatedAttendance){
        Attendance existingAttendance = attendanceRepository.findById(id).orElse(null);
        existingAttendance.setAttendance(updatedAttendance.getAttendance());
        return attendanceRepository.save(existingAttendance);
    }
}
