package com.leaguelinelite.backend.repository;

import com.leaguelinelite.backend.model.League;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeagueRepository extends JpaRepository<League, Long> {
    List<League> findAllByOrderByCreatedAtDesc();
}