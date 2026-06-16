package com.jothi.movieticketbooking.controller;

import com.jothi.movieticketbooking.dto.MovieDTO;
import com.jothi.movieticketbooking.entity.Movie;
import com.jothi.movieticketbooking.service.MovieService;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class MovieController {

    private final MovieService movieService;

    public MovieController(MovieService movieService) {
        this.movieService = movieService;
    }

    @Operation(
            summary = "Get all movies",
            description = "Returns all movies from database"
    )
    @GetMapping("/movies")
    public List<MovieDTO> getMovies() {
        return movieService.getAllMovieDTOs();
    }

    @PostMapping("/movies")
    public Movie addMovie(@RequestBody Movie movie) {
        return movieService.addMovie(movie);
    }

    @Operation(summary = "Search movie by language")
    @GetMapping("/movies/language/{language}")
    public List<MovieDTO> getMoviesByLanguage(
            @PathVariable String language) {

        return movieService.getMoviesByLanguage(language);
    }

    @Operation(summary = "Search movie by genre")
    @GetMapping("/movies/genre/{genre}")
    public List<MovieDTO> getMoviesByGenre(
            @PathVariable String genre) {

        return movieService.getMoviesByGenre(genre);
    }

    @Operation(summary = "Search movie by name")
    @GetMapping("/movies/search/{movieName}")
    public List<MovieDTO> searchMovie(
            @PathVariable String movieName) {

        return movieService.searchMovieByName(movieName);
    }

    @GetMapping("/movies/page")
    public Page<Movie> getMoviesWithPagination(

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "5")
            int size,

            @RequestParam(defaultValue = "movieName")
            String sortBy) {

        return movieService
                .getMoviesWithPagination(
                        page,
                        size,
                        sortBy
                );
    }

    // Inside your MovieController.java Class block body, inject these mappings:

    @PutMapping("/movies/{id}")
    public Movie updateMovie(
            @PathVariable int id,
            @RequestBody Movie movie) {
        return movieService.updateMovie(id, movie);
    }

    @DeleteMapping("/movies/{id}")
    public String deleteMovie(@PathVariable int id) {
        movieService.deleteMovie(id);
        return "Movie Erased Successfully Infrastructure Logs Reference";
    }
}