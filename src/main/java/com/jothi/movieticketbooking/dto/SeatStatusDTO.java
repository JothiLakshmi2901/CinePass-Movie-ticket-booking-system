package com.jothi.movieticketbooking.dto;

public class SeatStatusDTO {

    private int totalSeats;
    private int bookedSeats;
    private int availableSeats;

    public SeatStatusDTO() {
    }

    public SeatStatusDTO(
            int totalSeats,
            int bookedSeats,
            int availableSeats) {

        this.totalSeats = totalSeats;
        this.bookedSeats = bookedSeats;
        this.availableSeats = availableSeats;
    }

    public int getTotalSeats() {
        return totalSeats;
    }

    public void setTotalSeats(int totalSeats) {
        this.totalSeats = totalSeats;
    }

    public int getBookedSeats() {
        return bookedSeats;
    }

    public void setBookedSeats(int bookedSeats) {
        this.bookedSeats = bookedSeats;
    }

    public int getAvailableSeats() {
        return availableSeats;
    }

    public void setAvailableSeats(int availableSeats) {
        this.availableSeats = availableSeats;
    }
}