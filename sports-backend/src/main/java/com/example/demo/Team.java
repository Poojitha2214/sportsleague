package com.example.demo;

import jakarta.persistence.*;

@Entity
@Table(name = "teams")
public class Team {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100, unique = true)
    private String name;

    // 🔹 Default constructor required by JPA
    public Team() {}

    // 🔹 Constructor for convenience
    public Team(String name) {
        this.name = name;
    }

    // 🔹 Getters & Setters
    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
