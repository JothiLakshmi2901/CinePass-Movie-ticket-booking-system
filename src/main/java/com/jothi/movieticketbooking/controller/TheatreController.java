package com.jothi.movieticketbooking.controller;

import com.jothi.movieticketbooking.entity.Theatre;
import com.jothi.movieticketbooking.service.TheatreService;
import org.springframework.web.bind.annotation.*;
// FIXED: Added explicit CrossOrigin import statement
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@RestController
@RequestMapping("/theatres")
// FIXED: Configured multi-origin fallback parameters to break the CORS barrier completely
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
public class TheatreController {

    private final TheatreService theatreService;

    public TheatreController(TheatreService theatreService) {
        this.theatreService = theatreService;
    }

    @GetMapping
    public List<Theatre> getAllTheatres() {
        return theatreService.getAllTheatres();
    }

    @GetMapping("/{id}")
    public Theatre getTheatreById(@PathVariable int id) {
        return theatreService.getTheatreById(id);
    }

    @PostMapping
    public Theatre addTheatre(@RequestBody Theatre theatre) {
        return theatreService.addTheatre(theatre);
    }

    @PutMapping("/{id}")
    public Theatre updateTheatre(
            @PathVariable int id,
            @RequestBody Theatre theatre) {

        return theatreService.updateTheatre(id, theatre);
    }

    @DeleteMapping("/{id}")
    public String deleteTheatre(@PathVariable int id) {
        theatreService.deleteTheatre(id);
        return "Theatre Deleted Successfully";
    }

    @GetMapping("/location/{location}")
    public List<Theatre> getTheatresByLocation(
            @PathVariable String location){

        return theatreService.getTheatresByLocation(location);
    }
}