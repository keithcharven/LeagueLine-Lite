package com.leaguelinelite.backend.controller;

import com.leaguelinelite.backend.dto.LoginRequest;
import com.leaguelinelite.backend.dto.LoginResponse;
import com.leaguelinelite.backend.exception.UnauthorizedException;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        String email = request.email().trim().toLowerCase();
        String password = request.password();

        if ("organizer@leagueline.gg".equals(email) && "organizer123".equals(password)) {
            return new LoginResponse(
                    "ll-org-" + UUID.randomUUID(),
                    "Charven Organizer",
                    email,
                    "ORGANIZER"
            );
        }

        if ("manager@leagueline.gg".equals(email) && "manager123".equals(password)) {
            return new LoginResponse(
                    "ll-mgr-" + UUID.randomUUID(),
                    "Team Captain",
                    email,
                    "TEAM_MANAGER"
            );
        }

        throw new UnauthorizedException("Invalid email or password.");
    }
}