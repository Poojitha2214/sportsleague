package com.example.demo;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leagues")
@CrossOrigin(origins = "http://localhost:5173")
public class LeagueController {

    private final LeagueRepository leagueRepository;

    public LeagueController(LeagueRepository leagueRepository) {
        this.leagueRepository = leagueRepository;
    }

    // Get all leagues
    @GetMapping
    public List<League> getLeagues() {
        return leagueRepository.findAll();
    }

    // Add new league
    @PostMapping
    public League addLeague(@RequestBody League league) {
        return leagueRepository.save(league);
    }

    // Delete league by id
    @DeleteMapping("/{id}")
    public void deleteLeague(@PathVariable Long id) {
        leagueRepository.deleteById(id);
    }
}
