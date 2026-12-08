package com.leaguelinelite.backend.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record LeagueRequest(
        @NotBlank(message = "League name is required")
        @Size(max = 120, message = "League name must be at most 120 characters")
        String name,

        @NotBlank(message = "Game title is required")
        String game,

        @NotBlank(message = "Status is required")
        @Pattern(regexp = "OPEN|ONGOING|COMPLETED", message = "Status must be OPEN, ONGOING, or COMPLETED")
        String status,

        @NotNull(message = "Max teams is required")
        @Min(value = 2, message = "A league must allow at least 2 teams")
        @Max(value = 64, message = "Max teams cannot exceed 64")
        Integer maxTeams,

        @NotBlank(message = "Prize pool is required")
        String prizePool,

        @NotNull(message = "Start date is required")
        LocalDate startDate,

        @Size(max = 1000, message = "Description must be at most 1000 characters")
        String description
) {}