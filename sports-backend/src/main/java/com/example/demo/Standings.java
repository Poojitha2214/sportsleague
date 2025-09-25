package com.example.demo;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Standings {
    @Id
    private Long id;

    private String shortCode; // e.g., "MC" for Manchester City
    private String name;      // Team full name
    private int played;       // Matches played
    private int won;          // Wins
    private int drawn;        // Draws
    private int lost;         // Losses
    private int points;       // Points total
    
    // Form is stored as a comma-separated string like "W,W,D,L,W"
    private String form;

    public Standings() {}

    // Getters and setters for all fields

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getShortCode() { return shortCode; }
    public void setShortCode(String shortCode) { this.shortCode = shortCode; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getPlayed() { return played; }
    public void setPlayed(int played) { this.played = played; }

    public int getWon() { return won; }
    public void setWon(int won) { this.won = won; }

    public int getDrawn() { return drawn; }
    public void setDrawn(int drawn) { this.drawn = drawn; }

    public int getLost() { return lost; }
    public void setLost(int lost) { this.lost = lost; }

    public int getPoints() { return points; }
    public void setPoints(int points) { this.points = points; }

    public String getForm() { return form; }
    public void setForm(String form) { this.form = form; }
}
