package com.jothi.movieticketbooking.service;

import com.jothi.movieticketbooking.dto.BookingSummaryDTO;
import com.jothi.movieticketbooking.dto.RevenueDTO;
import com.jothi.movieticketbooking.dto.SeatStatusDTO;
import com.jothi.movieticketbooking.entity.Booking;

import java.util.List;

public interface BookingService {

    List<Booking> getAllBookings();

    Booking addBooking(Booking booking);

    List<RevenueDTO> getRevenueReport();

    String cancelBooking(int id);

    SeatStatusDTO getSeatStatus(int showId);

    List<BookingSummaryDTO> getBookingSummary();
}