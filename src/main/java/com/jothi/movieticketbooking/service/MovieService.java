package com.jothi.movieticketbooking.service;

import com.jothi.movieticketbooking.entity.Movie;
import com.jothi.movieticketbooking.repository.MovieRepository;
import org.springframework.stereotype.Service;
import com.jothi.movieticketbooking.dto.MovieDTO;
import java.util.stream.Collectors;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import java.util.List;

@Service
public class MovieService {

    private final MovieRepository movieRepository;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    public Movie addMovie(Movie movie) {
        return movieRepository.save(movie);
    }

    public List<MovieDTO> getAllMovieDTOs() {
        return movieRepository.findAll()
                .stream()
                .map(movie -> new MovieDTO(
                        movie.getId(),
                        movie.getMovieName(),
                        movie.getLanguage(),
                        movie.getGenre(),
                        movie.getDuration()
                ))
                .toList();
    }

    public List<MovieDTO> getMoviesByLanguage(String language) {
        return movieRepository.findByLanguage(language)
                .stream()
                .map(movie -> new MovieDTO(
                        movie.getId(),
                        movie.getMovieName(),
                        movie.getLanguage(),
                        movie.getGenre(),
                        movie.getDuration()
                ))
                .collect(Collectors.toList());
    }

    // FIXED NODE CORE IMPLEMENTATION ENGINE BLOCK:
    public List<MovieDTO> getMoviesByGenre(String genre) {
        List<Movie> movies = movieRepository.findByGenreContainingIgnoreCase(genre);

        // Map layout streams variables fixed mapping exact 5 parameter sequence orders matching your MovieDTO constructor
        return movies.stream()
                .map(movie -> new MovieDTO(
                        movie.getId(),
                        movie.getMovieName(),
                        movie.getLanguage(),  // 3rd parameter: language string type trace
                        movie.getGenre(),     // 4th parameter: genre string type trace
                        movie.getDuration()   // 5th parameter: duration integer primitive mapping trace
                ))
                .collect(Collectors.toList());
    }

    public List<MovieDTO> searchMovieByName(String movieName) {
        return movieRepository
                .findByMovieNameContainingIgnoreCase(movieName)
                .stream()
                .map(movie -> new MovieDTO(
                        movie.getId(),
                        movie.getMovieName(),
                        movie.getLanguage(),
                        movie.getGenre(),
                        movie.getDuration()
                ))
                .collect(Collectors.toList());
    }

    public Page<Movie> getMoviesWithPagination(
            int page,
            int size,
            String sortBy) {

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy));
        return movieRepository.findAll(pageable);
    }

    // Inside your MovieService.java Class block body, inject these implementation tracking methods:

    public Movie updateMovie(int id, Movie updatedMovie) {
        return movieRepository.findById(id)
                .map(existingMovie -> {
                    existingMovie.setMovieName(updatedMovie.getMovieName());
                    existingMovie.setGenre(updatedMovie.getGenre());
                    existingMovie.setLanguage(updatedMovie.getLanguage());
                    // Retaining default properties or values safely if incoming payload maps defaults
                    if(updatedMovie.getDuration() > 0) {
                        existingMovie.setDuration(updatedMovie.getDuration());
                    }
                    return movieRepository.save(existingMovie);
                })
                .orElseThrow(() -> new RuntimeException("Movie Entity record target lookup missing logic code sequence: " + id));
    }

    public void deleteMovie(int id) {
        movieRepository.deleteById(id);
    }
}