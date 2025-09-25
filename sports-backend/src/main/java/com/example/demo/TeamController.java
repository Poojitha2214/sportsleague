package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamController {

    private final TeamRepository repo;

    public TeamController(TeamRepository repo) {
        this.repo = repo;
    }

    // 🔹 Get all teams
    @GetMapping
    public List<Team> getAllTeams() {
        return repo.findAll();
    }

    // 🔹 Add new team
    @PostMapping
    public Team addTeam(@RequestBody Team team) {
        return repo.save(team);
    }

    // 🔹 Delete team by id
    @DeleteMapping("/{id}")
    public void deleteTeam(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
