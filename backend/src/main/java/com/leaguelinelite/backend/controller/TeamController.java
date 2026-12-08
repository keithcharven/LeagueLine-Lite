package com.leaguelinelite.backend.controller;

import com.leaguelinelite.backend.dto.TeamRequest;
import com.leaguelinelite.backend.dto.TeamResponse;
import com.leaguelinelite.backend.exception.BadRequestException;
import com.leaguelinelite.backend.exception.ResourceNotFoundException;
import com.leaguelinelite.backend.model.League;
import com.leaguelinelite.backend.model.Team;
import com.leaguelinelite.backend.repository.LeagueRepository;
import com.leaguelinelite.backend.repository.TeamRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class TeamController {

    private final LeagueRepository leagueRepository;
    private final TeamRepository teamRepository;

    public TeamController(LeagueRepository leagueRepository, TeamRepository teamRepository) {
        this.leagueRepository = leagueRepository;
        this.teamRepository = teamRepository;
    }

    @PostMapping("/leagues/{leagueId}/teams")
    @ResponseStatus(HttpStatus.CREATED)
    public TeamResponse registerTeam(@PathVariable Long leagueId, @Valid @RequestBody TeamRequest request) {
        League league = leagueRepository.findById(leagueId)
                .orElseThrow(() -> new ResourceNotFoundException("League with ID " + leagueId + " was not found."));

        if (!"OPEN".equalsIgnoreCase(league.getStatus())) {
            throw new BadRequestException("Registration is closed for this league (status: " + league.getStatus() + ").");
        }

        long currentTeams = teamRepository.countByLeagueId(leagueId);
        if (currentTeams >= league.getMaxTeams()) {
            throw new BadRequestException("This league has reached its maximum capacity of " + league.getMaxTeams() + " teams.");
        }

        String normalizedTag = request.tag().trim().toUpperCase();
        if (teamRepository.existsByLeagueIdAndTagIgnoreCase(leagueId, normalizedTag)) {
            throw new BadRequestException("Team tag [" + normalizedTag + "] is already registered in this league.");
        }

        Team team = new Team();
        team.setLeagueId(leagueId);
        team.setName(request.name().trim());
        team.setTag(normalizedTag);
        team.setCaptainName(request.captainName().trim());

        return TeamResponse.from(teamRepository.save(team));
    }

    @DeleteMapping("/teams/{teamId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeTeam(@PathVariable Long teamId) {
        if (!teamRepository.existsById(teamId)) {
            throw new ResourceNotFoundException("Team with ID " + teamId + " was not found.");
        }
        teamRepository.deleteById(teamId);
    }
}