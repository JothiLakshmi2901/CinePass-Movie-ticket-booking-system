package com.jothi.movieticketbooking.service;

import com.jothi.movieticketbooking.entity.Theatre;
import com.jothi.movieticketbooking.repository.TheatreRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TheatreService {

    private final TheatreRepository theatreRepository;

    public TheatreService(TheatreRepository theatreRepository) {
        this.theatreRepository = theatreRepository;
    }

    public List<Theatre> getAllTheatres() {
        return theatreRepository.findAll();
    }

    public Theatre getTheatreById(int id) {
        return theatreRepository.findById(id).orElse(null);
    }

    public Theatre addTheatre(Theatre theatre) {
        return theatreRepository.save(theatre);
    }

    public Theatre updateTheatre(int id, Theatre updatedTheatre) {

        Theatre theatre = theatreRepository.findById(id).orElse(null);

        if (theatre != null) {

            theatre.setTheatreName(updatedTheatre.getTheatreName());
            theatre.setLocation(updatedTheatre.getLocation());

            return theatreRepository.save(theatre);
        }

        return null;
    }

    public void deleteTheatre(int id) {
        theatreRepository.deleteById(id);
    }

    public List<Theatre> getTheatresByLocation(
            String location){

        return theatreRepository.findByLocation(location);
    }
}