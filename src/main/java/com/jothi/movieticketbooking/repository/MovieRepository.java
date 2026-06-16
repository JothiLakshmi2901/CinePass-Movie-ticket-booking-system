package com.jothi.movieticketbooking.repository;

import com.jothi.movieticketbooking.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Integer> {

    List<Movie> findByLanguage(String language);

    List<Movie> findByGenreContainingIgnoreCase(String genre);

    List<Movie> findByMovieNameContainingIgnoreCase(String movieName);
}