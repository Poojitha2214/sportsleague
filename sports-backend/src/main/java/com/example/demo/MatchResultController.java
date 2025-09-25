package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:5173")
public class MatchResultController {

    private final MatchResultRepository repo;
    private final MatchRepository matchRepo;

    public MatchResultController(MatchResultRepository repo, MatchRepository matchRepo) {
        this.repo = repo;
        this.matchRepo = matchRepo;
    }

    // Get all results
    @GetMapping
    public List<MatchResult> getAllResults() {
        return repo.findAll();
    }

    // Add a result
    @PostMapping
    public MatchResult addResult(@RequestBody MatchResultRequest request) {
        Match match = matchRepo.findById(request.getMatchId())
                .orElseThrow(() -> new RuntimeException("Match not found with ID: " + request.getMatchId()));

        MatchResult result = new MatchResult();
        result.setMatch(match);
        result.setHomeScore(request.getHomeScore());
        result.setAwayScore(request.getAwayScore());
        result.setResultDate(LocalDate.parse(request.getResultDate()));

        return repo.save(result);
    }
}
