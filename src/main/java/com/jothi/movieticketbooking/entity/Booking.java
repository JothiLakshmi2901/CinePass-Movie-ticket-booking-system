package com.jothi.movieticketbooking.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String customerName;

    private int numberOfTickets;

    @ManyToOne
    @JoinColumn(name = "show_id")
    private Show show;

    public Booking() {
    }

    public Booking(int id,
                   String customerName,
                   int numberOfTickets,
                   Show show) {

        this.id = id;
        this.customerName = customerName;
        this.numberOfTickets = numberOfTickets;
        this.show = show;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public int getNumberOfTickets() {
        return numberOfTickets;
    }

    public void setNumberOfTickets(int numberOfTickets) {
        this.numberOfTickets = numberOfTickets;
    }

    public Show getShow() {
        return show;
    }

    public void setShow(Show show) {
        this.show = show;
    }
}