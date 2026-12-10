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
}
