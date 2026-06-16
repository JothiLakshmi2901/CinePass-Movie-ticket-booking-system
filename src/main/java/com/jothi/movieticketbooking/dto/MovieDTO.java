package com.jothi.movieticketbooking.dto;

public class MovieDTO {

    private int id;
    private String movieName;
    private String language;
    private String genre;
    private int duration;

    public MovieDTO() {
    }

    public MovieDTO(
            int id,
            String movieName,
            String language,
            String genre,
            int duration) {

        this.id = id;
        this.movieName = movieName;
        this.language = language;
        this.genre = genre;
        this.duration = duration;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getMovieName() {
        return movieName;
    }

    public void setMovieName(String movieName) {
        this.movieName = movieName;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public int getDuration() {
        return duration;
    }

    public void setDuration(int duration) {
        this.duration = duration;
    }
}