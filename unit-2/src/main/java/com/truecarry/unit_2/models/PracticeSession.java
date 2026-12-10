package com.truecarry.unit_2.models;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
public class PracticeSession {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate date;
    private Integer targetYards;
    private Integer averageYards;
    private Integer shotCount;

    @ManyToOne
    @JoinColumn(name = "club_id")
    private Club club;

    public PracticeSession() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Integer getTargetYards() {
        return targetYards;
    }

    public void setTargetYards(Integer targetYards) {
        this.targetYards = targetYards;
    }

    public Integer getAverageYards() {
        return averageYards;
    }

    public void setAverageYards(Integer averageYards) {
        this.averageYards = averageYards;
    }

    public Integer getShotCount() {
        return shotCount;
    }

    public void setShotCount(Integer shotCount) {
        this.shotCount = shotCount;
    }

    public Club getClub() {
        return club;
    }

    public void setClub(Club club) {
        this.club = club;
    }
}
