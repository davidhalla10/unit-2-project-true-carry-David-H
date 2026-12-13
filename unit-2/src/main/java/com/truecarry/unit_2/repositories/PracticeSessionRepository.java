package com.truecarry.unit_2.repositories;

import com.truecarry.unit_2.models.PracticeSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PracticeSessionRepository extends JpaRepository<PracticeSession, Long> {
    List<PracticeSession> findByClubIdOrderByDateDescIdDesc(Long clubid);
}
