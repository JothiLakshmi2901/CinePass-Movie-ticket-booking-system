package com.jothi.movieticketbooking.service;

import com.jothi.movieticketbooking.dto.DashboardDTO;
import com.jothi.movieticketbooking.entity.Booking;
import com.jothi.movieticketbooking.repository.BookingRepository;
import com.jothi.movieticketbooking.repository.MovieRepository;
import com.jothi.movieticketbooking.repository.ShowRepository;
import com.jothi.movieticketbooking.repository.TheatreRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final MovieRepository movieRepository;
    private final TheatreRepository theatreRepository;
    private final ShowRepository showRepository;
    private final BookingRepository bookingRepository;

    public DashboardService(
            MovieRepository movieRepository,
            TheatreRepository theatreRepository,
            ShowRepository showRepository,
            BookingRepository bookingRepository) {

        this.movieRepository = movieRepository;
        this.theatreRepository = theatreRepository;
        this.showRepository = showRepository;
        this.bookingRepository = bookingRepository;
    }

    public DashboardDTO getDashboard() {

        long totalMovies = movieRepository.count();
        long totalTheatres = theatreRepository.count();
        long totalShows = showRepository.count();
        long totalBookings = bookingRepository.count();

        List<Booking> bookings = bookingRepository.findAll();

        double revenue = 0;

        for (Booking booking : bookings) {

            revenue +=
                    booking.getNumberOfTickets()
                            * booking.getShow().getTicketPrice();
        }

        return new DashboardDTO(
                totalMovies,
                totalTheatres,
                totalShows,
                totalBookings,
                revenue
        );
    }
}