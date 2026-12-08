package com.leaguelinelite.backend.dto;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;

import com.leaguelinelite.backend.model.League;

public record LeagueResponse(
        Long id,
        String name,
        String game,
        String status,
        Integer maxTeams,
        String prizePool,
        LocalDate startDate,
        String description,
        OffsetDateTime createdAt,
        long teamCount,
        List<TeamResponse> teams
) {
    public static LeagueResponse summary(League league, long teamCount) {
        return new LeagueResponse(
                league.getId(),
                league.getName(),
                league.getGame(),
                league.getStatus(),
                league.getMaxTeams(),
                league.getPrizePool(),
                league.getStartDate(),
                league.getDescription(),
                league.getCreatedAt(),
                teamCount,
                null
        );
    }

    public static LeagueResponse detail(League league, List<TeamResponse> teams) {
        return new LeagueResponse(
                league.getId(),
                league.getName(),
                league.getGame(),
                league.getStatus(),
                league.getMaxTeams(),
                league.getPrizePool(),
                league.getStartDate(),
                league.getDescription(),
                league.getCreatedAt(),
                teams.stream().filter(t -> "APPROVED".equals(t.status())).count(),
                teams
        );
    }
}