package com.leaguelinelite.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.leaguelinelite.backend.dto.TeamRequest;
import com.leaguelinelite.backend.dto.TeamResponse;
import com.leaguelinelite.backend.exception.BadRequestException;
import com.leaguelinelite.backend.exception.ResourceNotFoundException;
import com.leaguelinelite.backend.model.League;
import com.leaguelinelite.backend.model.Team;
import com.leaguelinelite.backend.repository.LeagueRepository;
import com.leaguelinelite.backend.repository.TeamRepository;

import jakarta.validation.Valid;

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

        if (teamRepository.countByLeagueIdAndStatus(leagueId, "APPROVED") >= league.getMaxTeams()) {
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

    @PatchMapping("/teams/{teamId}/approve")
    public TeamResponse approveTeam(@PathVariable Long teamId) {
        Team team = findTeam(teamId);
        League league = leagueRepository.findById(team.getLeagueId())
                .orElseThrow(() -> new ResourceNotFoundException("League was not found."));

        if (!"APPROVED".equals(team.getStatus())
                && teamRepository.countByLeagueIdAndStatus(league.getId(), "APPROVED") >= league.getMaxTeams()) {
            throw new BadRequestException("This league has reached its maximum capacity of " + league.getMaxTeams() + " teams.");
        }

        team.setStatus("APPROVED");
        return TeamResponse.from(teamRepository.save(team));
    }

    @PatchMapping("/teams/{teamId}/reject")
    public TeamResponse rejectTeam(@PathVariable Long teamId) {
        Team team = findTeam(teamId);
        team.setStatus("REJECTED");
        return TeamResponse.from(teamRepository.save(team));
    }



   @PatchMapping("/teams/{teamId}/result")
    public TeamResponse recordResult(@PathVariable Long teamId, @RequestParam boolean won) {
        Team team = findTeam(teamId);
        if (!"APPROVED".equals(team.getStatus())) {
            throw new BadRequestException("Only approved teams can have results.");
        }
        team.addResult(won);
        return TeamResponse.from(teamRepository.save(team));
    }

    @DeleteMapping("/teams/{teamId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeTeam(@PathVariable Long teamId) {
        teamRepository.delete(findTeam(teamId));
    }

    private Team findTeam(Long teamId) {
        return teamRepository.findById(teamId)
                .orElseThrow(() -> new ResourceNotFoundException("Team with ID " + teamId + " was not found."));
    }
}