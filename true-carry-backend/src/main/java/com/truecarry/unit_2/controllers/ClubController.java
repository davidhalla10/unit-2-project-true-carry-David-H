package com.truecarry.unit_2.controllers;

import com.truecarry.unit_2.repositories.PracticeSessionRepository;
import com.truecarry.unit_2.models.Club;
import com.truecarry.unit_2.repositories.ClubRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clubs")
public class ClubController {

    @Autowired
    private ClubRepository clubRepository;

    @Autowired
    private PracticeSessionRepository sessionRepository;

    @GetMapping
    public List<Club> getAllClubs() {
        return clubRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Club> getClubId(@PathVariable Long id) {
        Club club = clubRepository.findById(id).orElse(null);

        if (club == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(club);
    }

    @PostMapping
    public Club createClub(@RequestBody Club club) {
        return clubRepository.save(club);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Club> updateClub(@PathVariable Long id, @RequestBody Club updatedClub) {
        Club club = clubRepository.findById(id).orElse(null);

        if (club == null) {
            return ResponseEntity.notFound().build();
        }
        club.setName(updatedClub.getName());
        club.setType(updatedClub.getType());
        club.setClaimedYards(updatedClub.getClaimedYards());
        club.setInBag(updatedClub.isInBag());

        return ResponseEntity.ok(clubRepository.save(club));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Club> deleteClub(@PathVariable Long id) {
        Club club = clubRepository.findById(id).orElse(null);

        if (club == null) {
            return ResponseEntity.notFound().build();
        }
        sessionRepository.deleteAll(sessionRepository.findByClubIdOrderByDateDescIdDesc(id));
        clubRepository.delete(club);
        return ResponseEntity.ok(club);
    }
}
