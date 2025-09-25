package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TicketBookingRepository extends JpaRepository<TicketBooking , Long> {
    // Custom finder for booking logic
    TicketBooking MatchId(Long matchId);
    
    // JpaRepository gives you:
    // List<Ticket> findAll();
   //Ticket findByMatchId(Long matchId);
    // Ticket save(Ticket entity);
    // void deleteById(Long id);
}
