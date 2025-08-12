package com.akhil.studentmanagement.student_management_system.Model;

import jakarta.persistence.*;

@Entity
public class Teacher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    public Teacher() {}
    public Teacher(String name, Long id) {
        this.name = name;
        this.id =id;
    }
//    @ManyToMany
//    private Department department;

    public Long getId(){
        return id;
    }
    public void setId(Long id){
        this.id = id;
    }
    public String getName(){
        return name;
    }
    public void setName(String name){
        this.name=name;
    }
}
