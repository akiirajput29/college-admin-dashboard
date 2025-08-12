package com.akhil.studentmanagement.student_management_system.Repository;


import com.akhil.studentmanagement.student_management_system.Model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {}
