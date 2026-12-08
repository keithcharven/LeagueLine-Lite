package com.leaguelinelite.backend.dto;

import com.leaguelinelite.backend.model.Team;
import java.time.OffsetDateTime;

public record TeamResponse(
        Long id,
        Long leagueId,
        String name,
        String tag,
        String captainName,
        String status,
        OffsetDateTime createdAt
) {
    public static TeamResponse from(Team team) {
        return new TeamResponse(
                team.getId(),
                team.getLeagueId(),
                team.getName(),
                team.getTag(),
                team.getCaptainName(),
                team.getStatus(),
                team.getCreatedAt()
        );
    }
}