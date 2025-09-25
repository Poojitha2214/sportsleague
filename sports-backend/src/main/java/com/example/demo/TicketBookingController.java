package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:5173")
public class TicketBookingController {

    private final TicketBookingRepository repository;

    public TicketBookingController(TicketBookingRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<TicketBooking> getAllTickets() {
        return repository.findAll();
    }

    @PostMapping("/book")
    public TicketBooking bookTickets(@RequestBody TicketBooking booking) {
        // Optionally add validation or business logic here
        return repository.save(booking);
    }
}
