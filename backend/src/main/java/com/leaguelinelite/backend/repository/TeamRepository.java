package com.leaguelinelite.backend.repository;

import com.leaguelinelite.backend.model.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TeamRepository extends JpaRepository<Team, Long> {
    List<Team> findByLeagueIdOrderByCreatedAtAsc(Long leagueId);
    long countByLeagueId(Long leagueId);
    boolean existsByLeagueIdAndTagIgnoreCase(Long leagueId, String tag);
}