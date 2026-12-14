package com.truecarry.unit_2.controllers;

import com.truecarry.unit_2.models.Club;
import com.truecarry.unit_2.models.PracticeSession;
import com.truecarry.unit_2.repositories.ClubRepository;
import com.truecarry.unit_2.repositories.PracticeSessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api")
public class PracticeSessionController {
    @Autowired
    private PracticeSessionRepository sessionRepository;

    @Autowired
    private ClubRepository clubRepository;

    @GetMapping("/sessions")
    public List<PracticeSession> getAllSessions() {
        return sessionRepository.findAll();
    }

    @GetMapping("/clubs/{clubId}/sessions")
    public ResponseEntity<List<PracticeSession>> getSessionsForClub(@PathVariable Long clubId) {
        if (!clubRepository.existsById(clubId)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(sessionRepository.findByClubIdOrderByDateDescIdDesc(clubId));
    }

    @PostMapping("/clubs/{clubId}/sessions")
    public ResponseEntity<PracticeSession> createSession(@PathVariable Long clubId, @RequestBody PracticeSession session) {
        Club club = clubRepository.findById(clubId).orElse(null);

        if (club == null) {
            return ResponseEntity.notFound().build();
        }

        session.setClub(club);
        session.setDate(LocalDate.now());

        return ResponseEntity.ok(sessionRepository.save(session));
    }

    @DeleteMapping("/sessions/{id}")
    public ResponseEntity<PracticeSession> deleteSession(@PathVariable Long id) {
        PracticeSession session = sessionRepository.findById(id).orElse(null);

        if (session == null) {
            return ResponseEntity.notFound().build();
        }
        sessionRepository.delete(session);

        return ResponseEntity.ok(session);
    }
}
