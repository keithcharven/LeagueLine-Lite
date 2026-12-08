package com.leaguelinelite.backend.controller;

import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.leaguelinelite.backend.dto.LoginRequest;
import com.leaguelinelite.backend.dto.LoginResponse;
import com.leaguelinelite.backend.dto.RegisterRequest;
import com.leaguelinelite.backend.exception.BadRequestException;
import com.leaguelinelite.backend.exception.UnauthorizedException;
import com.leaguelinelite.backend.model.User;
import com.leaguelinelite.backend.repository.UserRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public LoginResponse register(@Valid @RequestBody RegisterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();

        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new BadRequestException("An account with this email already exists.");
        }

        User user = new User();
        user.setName(request.name().trim());
        user.setEmail(normalizedEmail);
        user.setPassword(request.password());
        user.setRole(request.role().trim().toUpperCase());

        User saved = userRepository.save(user);
        return buildAuthResponse(saved);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .filter(u -> u.getPassword().equals(request.password()))
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));

        return buildAuthResponse(user);
    }

    private LoginResponse buildAuthResponse(User user) {
        String prefix = "ORGANIZER".equals(user.getRole()) ? "ll-org-" : "ll-mgr-";
        return new LoginResponse(
                prefix + UUID.randomUUID(),
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }
}