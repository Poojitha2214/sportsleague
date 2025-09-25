package com.example.demo;

import jakarta.persistence.*;

@Entity
@Table(name = "notifications")
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type;   // e.g. "match", "info", "update"
    private String msg;    // message content
    private String time;   // e.g. "2 min ago"

    public Notification() {}

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getMsg() { return msg; }
    public void setMsg(String msg) { this.msg = msg; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
}
