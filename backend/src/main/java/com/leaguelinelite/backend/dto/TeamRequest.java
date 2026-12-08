package com.leaguelinelite.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TeamRequest(
        @NotBlank(message = "Team name is required")
        @Size(max = 100, message = "Team name must be at most 100 characters")
        String name,

        @NotBlank(message = "Team tag is required")
        @Size(min = 2, max = 10, message = "Team tag must be 2 to 10 characters")
        String tag,

        @NotBlank(message = "Captain name is required")
        @Size(max = 100, message = "Captain name must be at most 100 characters")
        String captainName
) {}