package com.example.demo;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class StandingsController {

    private final StandingsRepository standingsRepository;

    public StandingsController(StandingsRepository standingsRepository) {
        this.standingsRepository = standingsRepository;
    }

    @GetMapping("/standings")
    public List<Standings> getStandings() {
        return standingsRepository.findAllByOrderByPointsDesc();
    }

    @PostMapping("/standings")
    public Standings createStandings(@RequestBody Standings newStandings) {
        return standingsRepository.save(newStandings);
    }
}
