package com.leaguelinelite.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Full name is required")
        @Size(max = 100, message = "Name must be at most 100 characters")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Enter a valid email address")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 6, max = 120, message = "Password must be at least 6 characters")
        String password,

        @NotBlank(message = "Role is required")
        @Pattern(regexp = "ORGANIZER|TEAM_MANAGER|FAN", message = "Role must be ORGANIZER, TEAM_MANAGER or FAN")
        String role
) {}