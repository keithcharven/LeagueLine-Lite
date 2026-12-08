package com.leaguelinelite.backend.dto;

public record LoginResponse(
        String token,
        String name,
        String email,
        String role
) {}