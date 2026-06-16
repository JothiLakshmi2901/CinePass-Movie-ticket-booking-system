// Array to maintain list of multiple selected coordinates at a time
let selectedSeatsList = [];
const ticketPrice = 190.00;
const urlParams = new URLSearchParams(window.location.search);
const showId = urlParams.get('showId') || 1;

document.addEventListener("DOMContentLoaded", () => {
    loadSeatLayoutMatrix(showId);
});

// 1. Load and Render Split Columns Spatial Grid Layout matching uploaded reference photo
async function loadSeatLayoutMatrix(id) {
    try {
        const response = await fetch(`http://localhost:8081/bookings/seat-status/${id}`);
        const seatData = await response.json();

        const gridContainer = document.getElementById('dynamic-seat-matrix');
        gridContainer.innerHTML = '';

        const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

        rows.forEach(row => {
            const rowDiv = document.createElement('div');
            rowDiv.className = "flex items-center gap-8"; // Explicit Center aisle gap spacing look

            // LEFT SIDE SEAT BLOCK COLUMN (Seats 1 to 4)
            const leftCol = document.createElement('div');
            leftCol.className = "flex gap-2.5";
            for(let i = 1; i <= 4; i++) {
                createSeatButtonNode(row, i, seatData, leftCol);
            }

            // RIGHT SIDE SEAT BLOCK COLUMN (Seats 5 to 8)
            const rightCol = document.createElement('div');
            rightCol.className = "flex gap-2.5";
            for(let i = 5; i <= 8; i++) {
                createSeatButtonNode(row, i, seatData, rightCol);
            }

            rowDiv.appendChild(leftCol);
            rowDiv.appendChild(rightCol);
            gridContainer.appendChild(rowDiv);
        });

    } catch (error) {
        console.error("Error loading seat allocations layout matrix:", error);
    }
}

// Helper block to construct specific interactive seat cells
function createSeatButtonNode(row, indexNumber, seatData, columnWrapper) {
    const seatId = `${row}${String(indexNumber).padStart(2, '0')}`; // Renders as A01, F02, etc. matching your text
    const btn = document.createElement('button');
    btn.className = "w-8 h-8 rounded-xl font-bold text-xs transition duration-150 flex items-center justify-center";

    const isBooked = seatData.bookedSeats && seatData.bookedSeats.includes(seatId);

    if (isBooked) {
        // Reserved style rules matching gray blocks layout properties from screen sample
        btn.classList.add("bg-slate-300", "text-slate-400", "cursor-not-allowed");
        btn.disabled = true;
    } else {
        // Vacant base layout state
        btn.classList.add("bg-white", "text-slate-700", "border-2", "border-slate-300", "hover:border-indigo-600");
        btn.onclick = () => toggleMultipleSeatSelection(btn, seatId);
    }
    columnWrapper.appendChild(btn);
}

// 2. Local State Management Multi-Choice Selection Handler
function toggleMultipleSeatSelection(buttonElement, seatId) {
    const index = selectedSeatsList.indexOf(seatId);

    if (index > -1) {
        // Seat already active inside tracking matrix, user wants to unselect it
        selectedSeatsList.splice(index, 1);
        buttonElement.className = "w-8 h-8 bg-white text-slate-700 border-2 border-slate-300 hover:border-indigo-600 rounded-xl font-bold text-xs transition duration-150";
    } else {
        // User selects a vacant seat slot element node
        selectedSeatsList.push(seatId);
        buttonElement.className = "w-8 h-8 bg-indigo-600 text-white border-2 border-indigo-600 rounded-xl font-bold text-xs transition duration-150 shadow-md shadow-indigo-600/30";
    }

    // Update Bottom Panel Displays values text items sequences
    const totalSelected = selectedSeatsList.length;
    const seatDisplay = document.getElementById('seatSelectionDisplay');
    const priceDisplay = document.getElementById('priceSelectionDisplay');

    if (totalSelected > 0) {
        // Sort arrays tokens text to look orderly (e.g. F02, F07)
        selectedSeatsList.sort();
        seatDisplay.innerText = selectedSeatsList.join(", ");
        priceDisplay.innerText = `₹${(totalSelected * ticketPrice).toFixed(2)}`;
    } else {
        seatDisplay.innerText = "No Seats Chosen";
        priceDisplay.innerText = "₹0.00";
    }
}

// 3. Post Booking Payload to /bookings POST Endpoint LOOP
async function submitBookingTransaction() {
    if (selectedSeatsList.length === 0) {
        alert("Please allocate or select at least one vacant seat coordinate before checkout.");
        return;
    }

    let completionSuccessFlag = true;

    // Loop through each selected seat to fulfill backend mapping payloads
    for (const seat of selectedSeatsList) {
        const bookingPayload = {
            showId: parseInt(showId),
            seatNumber: seat,
            price: ticketPrice,
            bookingStatus: "CONFIRMED"
        };

        try {
            const response = await fetch('http://localhost:8081/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookingPayload)
            });

            if (!response.ok) {
                completionSuccessFlag = false;
                console.error(`Allocation conflict running checkout against seat token ${seat}`);
            }
        } catch (error) {
            completionSuccessFlag = false;
            console.error("Critical booking transaction pipeline interruption:", error);
        }
    }

    if (completionSuccessFlag) {
        localStorage.setItem('latestSeatConfirmed', selectedSeatsList.join(", "));
        window.location.href = "success.html";
    } else {
        alert("Some transaction elements were blocked or seats were already processed. Please reload matrix.");
        window.location.reload();
    }
}