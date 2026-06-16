package com.jothi.movieticketbooking.repository;

import com.jothi.movieticketbooking.entity.Show;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShowRepository extends JpaRepository<Show,Integer> {
}