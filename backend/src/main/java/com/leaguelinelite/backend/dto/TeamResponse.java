package com.leaguelinelite.backend.dto;

import java.time.OffsetDateTime;

import com.leaguelinelite.backend.model.Team;

public record TeamResponse(
        Long id,
        Long leagueId,
        String name,
        String tag,
        String captainName,
        String status,
        OffsetDateTime createdAt,
        int wins,
        int losses
) {
    public static TeamResponse from(Team team) {
        return new TeamResponse(
                team.getId(),
                team.getLeagueId(),
                team.getName(),
                team.getTag(),
                team.getCaptainName(),
                team.getStatus(),
                team.getCreatedAt(),
                team.getWins(),
                team.getLosses()
        );
    }
}