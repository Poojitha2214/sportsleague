package com.example.demo;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(origins = "http://localhost:5173") // allow frontend React app
public class MatchController {

    private final MatchRepository repo;
    private final TeamRepository teamRepo;

    public MatchController(MatchRepository repo, TeamRepository teamRepo) {
        this.repo = repo;
        this.teamRepo = teamRepo;
    }

    // 🔹 Get all matches
    @GetMapping
    public List<Match> getAllMatches() {
        return repo.findAll();
    }

    // 🔹 Add new match
    @PostMapping
    public ResponseEntity<?> addMatch(@RequestBody MatchRequest request) {

        // Trim inputs
        String homeName = request.getHomeTeam().trim();
        String awayName = request.getAwayTeam().trim();
        String venue = request.getVenue() != null ? request.getVenue().trim() : "";

        // Check if home and away are same
        if (homeName.equalsIgnoreCase(awayName)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Home and Away team must be different");
        }

        // Validate home team
        Team home = teamRepo.findByName(homeName).orElse(null);
        if (home == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Home team does not exist: " + homeName);
        }

        // Validate away team
        Team away = teamRepo.findByName(awayName).orElse(null);
        if (away == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Away team does not exist: " + awayName);
        }

        // Validate date
        LocalDate matchDate;
        try {
            matchDate = LocalDate.parse(request.getMatchDate());
        } catch (DateTimeParseException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Invalid date format. Use yyyy-MM-dd");
        }

        // Save match
        Match match = new Match();
        match.setHomeTeam(home);
        match.setAwayTeam(away);
        match.setMatchDate(matchDate);
        match.setVenue(venue);

        Match savedMatch = repo.save(match);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedMatch);
    }

    // 🔹 Delete match
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMatch(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Match not found with id: " + id);
        }
        repo.deleteById(id);
        return ResponseEntity.ok("Match deleted successfully");
    }
}
