package com.jothi.movieticketbooking.service;

import com.jothi.movieticketbooking.entity.Show;
import com.jothi.movieticketbooking.repository.BookingRepository;
import com.jothi.movieticketbooking.repository.ShowRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShowService {

    private final ShowRepository showRepository;
    private final BookingRepository bookingRepository;

    public ShowService(
            ShowRepository showRepository,
            BookingRepository bookingRepository) {

        this.showRepository = showRepository;
        this.bookingRepository = bookingRepository;
    }

    public List<Show> getAllShows() {
        return showRepository.findAll();
    }

    public Show addShow(Show show) {
        return showRepository.save(show);
    }

    public void deleteShow(int id) {

        // delete all bookings related to this show
        bookingRepository.deleteByShowId(id);

        // then delete show
        showRepository.deleteById(id);
    }

}