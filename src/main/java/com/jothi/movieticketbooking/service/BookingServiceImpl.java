package com.jothi.movieticketbooking.service;

import com.jothi.movieticketbooking.dto.BookingSummaryDTO;
import com.jothi.movieticketbooking.dto.RevenueDTO;
import com.jothi.movieticketbooking.dto.SeatStatusDTO;
import com.jothi.movieticketbooking.entity.Booking;
import com.jothi.movieticketbooking.entity.Show;
import com.jothi.movieticketbooking.exception.ResourceNotFoundException;
import com.jothi.movieticketbooking.exception.SeatNotAvailableException;
import com.jothi.movieticketbooking.repository.BookingRepository;
import com.jothi.movieticketbooking.repository.ShowRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final ShowRepository showRepository;

    public BookingServiceImpl(
            BookingRepository bookingRepository,
            ShowRepository showRepository) {

        this.bookingRepository = bookingRepository;
        this.showRepository = showRepository;
    }

    @Override
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Override
    public Booking addBooking(Booking booking) {

        int showId = booking.getShow().getId();

        Show show = showRepository.findById(showId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Show not found"));

        List<Booking> existingBookings =
                bookingRepository.findByShowId(showId);

        int bookedSeats = 0;

        for (Booking b : existingBookings) {
            bookedSeats += b.getNumberOfTickets();
        }

        int availableSeats =
                show.getTotalSeats() - bookedSeats;

        if (booking.getNumberOfTickets() > availableSeats) {

            throw new SeatNotAvailableException(
                    "Only " + availableSeats +
                            " seats available");
        }

        return bookingRepository.save(booking);
    }

    @Override
    public List<RevenueDTO> getRevenueReport() {

        List<Object[]> results =
                bookingRepository.getRevenueByMovie();

        List<RevenueDTO> revenueList =
                new ArrayList<>();

        for (Object[] row : results) {

            revenueList.add(
                    new RevenueDTO(
                            row[0].toString(),
                            Double.parseDouble(
                                    row[1].toString()
                            )
                    )
            );
        }

        return revenueList;
    }

    @Override
    public String cancelBooking(int bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        bookingRepository.delete(booking);

        return "Booking cancelled successfully";
    }

    @Override
    public SeatStatusDTO getSeatStatus(int showId) {

        Show show = showRepository.findById(showId)
                .orElseThrow(() ->
                        new RuntimeException("Show not found"));

        List<Booking> bookings =
                bookingRepository.findByShowId(showId);

        int bookedSeats = 0;

        for (Booking booking : bookings) {
            bookedSeats += booking.getNumberOfTickets();
        }

        int availableSeats =
                show.getTotalSeats() - bookedSeats;

        return new SeatStatusDTO(
                show.getTotalSeats(),
                bookedSeats,
                availableSeats
        );
    }

    @Override
    public List<BookingSummaryDTO> getBookingSummary() {

        List<Show> shows = showRepository.findAll();

        List<BookingSummaryDTO> summaryList =
                new ArrayList<>();

        for (Show show : shows) {

            int bookedTickets =
                    bookingRepository.findAll()
                            .stream()
                            .filter(b ->
                                    b.getShow().getId()
                                            == show.getId())
                            .mapToInt(
                                    Booking::getNumberOfTickets)
                            .sum();

            int balanceTickets =
                    show.getTotalSeats()
                            - bookedTickets;

            double revenue =
                    bookedTickets
                            * show.getTicketPrice();

            BookingSummaryDTO dto =
                    new BookingSummaryDTO();

            dto.setShowTime(show.getShowTime());
            dto.setTheatreName(show.getTheatre().getTheatreName());
            dto.setTicketsBooked(bookedTickets);
            dto.setBalanceTickets(balanceTickets);
            dto.setRevenue(revenue);

            summaryList.add(dto);
        }

        return summaryList;
    }
}