package com.truecarry.unit_2.controllers;

import com.truecarry.unit_2.models.Club;
import com.truecarry.unit_2.repositories.ClubRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/clubs")
public class ClubController {

    @Autowired
    private ClubRepository clubRepository;

    @PostMapping
    public Club createClub(@RequestBody Club club) {
        return clubRepository.save(club);
    }
}
