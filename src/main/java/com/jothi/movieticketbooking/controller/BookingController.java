package com.jothi.movieticketbooking.controller;

import com.jothi.movieticketbooking.entity.Booking;
import com.jothi.movieticketbooking.service.BookingService;
import org.springframework.web.bind.annotation.*;
import com.jothi.movieticketbooking.dto.RevenueDTO;
import com.jothi.movieticketbooking.dto.SeatStatusDTO;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.jothi.movieticketbooking.dto.BookingSummaryDTO;

import java.util.List;

@RestController
@RequestMapping("/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public List<Booking> getBookings() {
        return bookingService.getAllBookings();
    }

    @PostMapping
    public Booking addBooking(@RequestBody Booking booking) {
        return bookingService.addBooking(booking);
    }

    @GetMapping("/revenue")
    public List<RevenueDTO> getRevenueReport() {

        return bookingService.getRevenueReport();
    }

    @DeleteMapping("/{id}")
    public String cancelBooking(
            @PathVariable int id) {

        return bookingService.cancelBooking(id);
    }

    @GetMapping("/seat-status/{showId}")
    public SeatStatusDTO getSeatStatus(
            @PathVariable int showId) {

        return bookingService.getSeatStatus(showId);
    }

    @GetMapping("/summary")
    public List<BookingSummaryDTO> getBookingSummary() {

        return bookingService.getBookingSummary();
    }
}