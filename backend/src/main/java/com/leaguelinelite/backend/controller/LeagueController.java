package com.leaguelinelite.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.leaguelinelite.backend.dto.LeagueRequest;
import com.leaguelinelite.backend.dto.LeagueResponse;
import com.leaguelinelite.backend.dto.TeamResponse;
import com.leaguelinelite.backend.exception.ResourceNotFoundException;
import com.leaguelinelite.backend.model.League;
import com.leaguelinelite.backend.repository.LeagueRepository;
import com.leaguelinelite.backend.repository.TeamRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/leagues")
public class LeagueController {

    private final LeagueRepository leagueRepository;
    private final TeamRepository teamRepository;

    public LeagueController(LeagueRepository leagueRepository, TeamRepository teamRepository) {
        this.leagueRepository = leagueRepository;
        this.teamRepository = teamRepository;
    }

    @GetMapping
    public List<LeagueResponse> getAllLeagues() {
        return leagueRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(league -> LeagueResponse.summary(
                        league,
                        teamRepository.countByLeagueIdAndStatus(league.getId(), "APPROVED")
                ))
                .toList();
    }

    @GetMapping("/{id}")
    public LeagueResponse getLeagueById(@PathVariable Long id) {
        League league = leagueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("League with ID " + id + " was not found."));

        List<TeamResponse> teams = teamRepository.findByLeagueIdOrderByCreatedAtAsc(id)
                .stream()
                .map(TeamResponse::from)
                .toList();

        return LeagueResponse.detail(league, teams);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LeagueResponse createLeague(@Valid @RequestBody LeagueRequest request) {
        League league = new League();
        applyRequest(league, request);
        League saved = leagueRepository.save(league);
        return LeagueResponse.summary(saved, 0);
    }

    @PutMapping("/{id}")
    public LeagueResponse updateLeague(@PathVariable Long id, @Valid @RequestBody LeagueRequest request) {
        League league = leagueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("League with ID " + id + " was not found."));

        applyRequest(league, request);
        League updated = leagueRepository.save(league);
                long count = teamRepository.countByLeagueIdAndStatus(updated.getId(), "APPROVED");
        return LeagueResponse.summary(updated, count);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteLeague(@PathVariable Long id) {
        if (!leagueRepository.existsById(id)) {
            throw new ResourceNotFoundException("League with ID " + id + " was not found.");
        }
        leagueRepository.deleteById(id);
    }

    private void applyRequest(League league, LeagueRequest request) {
        league.setName(request.name().trim());
        league.setGame(request.game().trim());
        league.setStatus(request.status().trim().toUpperCase());
        league.setMaxTeams(request.maxTeams());
        league.setPrizePool(request.prizePool().trim());
        league.setStartDate(request.startDate());
        league.setDescription(request.description() == null ? "" : request.description().trim());
    }
}