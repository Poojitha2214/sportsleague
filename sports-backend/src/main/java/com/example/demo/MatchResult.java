package com.example.demo;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "match_result")
public class MatchResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Link to match
    @ManyToOne
    @JoinColumn(name = "match_id", nullable = false)
    private Match match;

    private int homeScore;
    private int awayScore;

    @Column(name = "result_date")
    private LocalDate resultDate;

    @Column(name = "created_at", updatable = false, insertable = false)
    private java.sql.Timestamp createdAt;

    public MatchResult() {}

    public MatchResult(Match match, int homeScore, int awayScore, LocalDate resultDate) {
        this.match = match;
        this.homeScore = homeScore;
        this.awayScore = awayScore;
        this.resultDate = resultDate;
    }

    // Getters & setters
    public Long getId() { return id; }

    public Match getMatch() { return match; }
    public void setMatch(Match match) { this.match = match; }

    public int getHomeScore() { return homeScore; }
    public void setHomeScore(int homeScore) { this.homeScore = homeScore; }

    public int getAwayScore() { return awayScore; }
    public void setAwayScore(int awayScore) { this.awayScore = awayScore; }

    public LocalDate getResultDate() { return resultDate; }
    public void setResultDate(LocalDate resultDate) { this.resultDate = resultDate; }

    public java.sql.Timestamp getCreatedAt() { return createdAt; }
}
