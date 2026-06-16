package com.jothi.movieticketbooking.repository;

import com.jothi.movieticketbooking.entity.Theatre;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TheatreRepository extends JpaRepository<Theatre, Integer> {
    List<Theatre> findByLocation(String location);

}