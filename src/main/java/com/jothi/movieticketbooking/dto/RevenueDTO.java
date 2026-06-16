package com.jothi.movieticketbooking.dto;

public class RevenueDTO {

    private String movieName;
    private double revenue;

    public RevenueDTO() {
    }

    public RevenueDTO(String movieName, double revenue) {
        this.movieName = movieName;
        this.revenue = revenue;
    }

    public String getMovieName() {
        return movieName;
    }

    public void setMovieName(String movieName) {
        this.movieName = movieName;
    }

    public double getRevenue() {
        return revenue;
    }

    public void setRevenue(double revenue) {
        this.revenue = revenue;
    }
}