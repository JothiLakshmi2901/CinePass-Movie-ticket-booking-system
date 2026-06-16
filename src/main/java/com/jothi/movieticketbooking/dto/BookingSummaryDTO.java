package com.jothi.movieticketbooking.dto;

public class BookingSummaryDTO {

    private String showTime;
    private String theatreName;
    private int ticketsBooked;
    private int balanceTickets;
    private double revenue;

    public BookingSummaryDTO() {
    }

    public String getShowTime() {
        return showTime;
    }

    public void setShowTime(String showTime) {
        this.showTime = showTime;
    }

    public String getTheatreName() {
        return theatreName;
    }

    public void setTheatreName(String theatreName) {
        this.theatreName = theatreName;
    }

    public int getTicketsBooked() {
        return ticketsBooked;
    }

    public void setTicketsBooked(int ticketsBooked) {
        this.ticketsBooked = ticketsBooked;
    }

    public int getBalanceTickets() {
        return balanceTickets;
    }

    public void setBalanceTickets(int balanceTickets) {
        this.balanceTickets = balanceTickets;
    }

    public double getRevenue() {
        return revenue;
    }

    public void setRevenue(double revenue) {
        this.revenue = revenue;
    }
}