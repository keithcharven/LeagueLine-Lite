package com.leaguelinelite.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.leaguelinelite.backend.model.Team;

public interface TeamRepository extends JpaRepository<Team, Long> {
    List<Team> findByLeagueIdOrderByCreatedAtAsc(Long leagueId);
    long countByLeagueIdAndStatus(Long leagueId, String status);
    boolean existsByLeagueIdAndTagIgnoreCase(Long leagueId, String tag);
}