package com.jothi.movieticketbooking.repository;

import com.jothi.movieticketbooking.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface BookingRepository
        extends JpaRepository<Booking, Integer> {

    List<Booking> findByShowId(int showId);

    @Transactional
    void deleteByShowId(int showId);

    @Query("""
    SELECT
    b.show.movie.movieName,
    SUM(b.numberOfTickets * b.show.ticketPrice)
    FROM Booking b
    GROUP BY b.show.movie.movieName
    """)
    List<Object[]> getRevenueByMovie();
}