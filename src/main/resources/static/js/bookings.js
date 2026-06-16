document.addEventListener("DOMContentLoaded", () => {
    fetchSystemMasterBookings();
});

async function fetchSystemMasterBookings() {

    try {

        const response =
            await fetch(
                "http://localhost:8081/bookings"
            );

        const bookings =
            await response.json();

        console.log(bookings); // <-- add this

        const tbody =
            document.getElementById(
                "masterBookingsTableBody"
            );

        tbody.innerHTML = "";

        bookings.forEach(b => {

            const tr =
                document.createElement("tr");

            const balanceTickets =
                b.show.totalSeats -
                b.numberOfTickets;

            const revenue =
                b.numberOfTickets *
                b.show.ticketPrice;

            tr.innerHTML = `
                <td class="p-3 font-medium text-white">
                    ${b.show.showTime}
                </td>

                <td class="p-3 text-slate-300">
                    ${b.show.theatre.theatreName}
                </td>

                <td class="p-3 text-emerald-400 font-bold">
                    ${b.numberOfTickets}
                </td>

                <td class="p-3 text-amber-400 font-bold">
                    ${balanceTickets}
                </td>

                <td class="p-3 text-right text-indigo-400 font-bold">
                    ₹${revenue}
                </td>
            `;

            tbody.appendChild(tr);
        });

    } catch (error) {

        console.error(error);
    }
}