package com.akhil.studentmanagement.student_management_system.Model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
public class Attendance {
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;
//    public Long getId(){
//        return id;
//    }
//    public void setId(Long id){
//        this.id=id;
//    }
    public Attendance(){}
    public Attendance(Long id, Enrollment enrollment, LocalDate attendance_Date, boolean attendance){
        this.id=id;
        this.enrollment=enrollment;
        this.attendance = attendance;
        this.attendance_Date=attendance_Date;
    }

    @OneToOne
    private Enrollment enrollment;
    public Enrollment getEnrollment(){
        return enrollment;
    }
    public void setEnrollment(Enrollment enrollment){
        this.enrollment=enrollment;
    }
    private LocalDate attendance_Date;
    private boolean attendance;

    public LocalDate getAttendance_Date(){
        return attendance_Date;
    }
    public void setAttendance_Date(LocalDate attendance_Date){
        this.attendance_Date=attendance_Date;
    }

    public boolean getAttendance(){
        return attendance;
    }
    public void setAttendance(boolean attendance){
        this.attendance=attendance;
    }
}
