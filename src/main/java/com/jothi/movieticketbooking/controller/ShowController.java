package com.jothi.movieticketbooking.controller;

import com.jothi.movieticketbooking.entity.Show;
import com.jothi.movieticketbooking.service.ShowService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@RestController
@RequestMapping("/shows")
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE})
public class ShowController {

    private final ShowService showService;

    public ShowController(ShowService showService) {
        this.showService = showService;
    }

    @GetMapping
    public List<Show> getShows() {
        return showService.getAllShows();
    }

    @PostMapping
    public Show addShow(@RequestBody Show show) {
        return showService.addShow(show);
    }

    // ADDED LOGIC CORE: Endpoint to drop show entity parameters from repository
    @DeleteMapping("/{id}")
    public String deleteShow(@PathVariable int id) {
        showService.deleteShow(id); // Ensure your ShowService has a deleteShow(id) method matching repository.deleteById(id)
        return "Show Deleted Successfully Instance Reference";
    }
}