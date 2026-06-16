document.addEventListener("DOMContentLoaded", () => {

    loadMoviesDropdown();
    loadTheatresDropdown();
    loadLiveSchedulesTimeline();

});

async function loadMoviesDropdown() {

    try {

        const response =
            await fetch("http://localhost:8081/movies");

        const movies =
            await response.json();

        const movieSelect =
            document.getElementById("sMovieId");

        movieSelect.innerHTML =
            '<option value="">Select Movie</option>';

        movies.forEach(movie => {

            movieSelect.innerHTML += `
                <option value="${movie.id}">
                    ${movie.movieName}
                </option>
            `;

        });

    }
    catch(error) {

        console.error(
            "Movie dropdown load failed",
            error
        );

    }
}

async function loadTheatresDropdown() {

    try {

        const response =
            await fetch("http://localhost:8081/theatres");

        const theatres =
            await response.json();

        const theatreSelect =
            document.getElementById("sTheatreId");

        theatreSelect.innerHTML =
            '<option value="">Select Theatre</option>';

        theatres.forEach(theatre => {

            theatreSelect.innerHTML += `
                <option value="${theatre.id}">
                    ${theatre.theatreName}
                    (${theatre.location})
                </option>
            `;

        });

    }
    catch(error) {

        console.error(
            "Theatre dropdown load failed",
            error
        );

    }
}

async function dispatchNewShowSchedule(event) {

    event.preventDefault();

    const payload = {

        movie: {
            id: Number(
                document.getElementById("sMovieId").value
            )
        },

        theatre: {
            id: Number(
                document.getElementById("sTheatreId").value
            )
        },

        showTime:
            document.getElementById("sTime").value,

        ticketPrice: 150,

        totalSeats: 100
    };

    console.log(payload);

    const response =
        await fetch(
            "http://localhost:8081/shows",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json"
                },
                body: JSON.stringify(payload)
            }
        );

    if(response.ok){

        document
            .getElementById("showForm")
            .reset();

        loadLiveSchedulesTimeline();
    }
}

async function loadLiveSchedulesTimeline() {
    try {
        const response = await fetch('http://localhost:8081/shows');
        const shows = await response.json();
        
        const tbody = document.getElementById('showsScheduleGridBody');
        tbody.innerHTML = '';

        // FIXED: Added (show, index) loop parameter to render consecutive Serial numbers
        shows.forEach((show, index) => {
            const tr = document.createElement('tr');
            tr.className = "hover:bg-slate-900/40 transition border-b border-slate-800";

            const movieName = show.movie ? show.movie.movieName : `Movie ID Ref: ${show.movieId || 'undefined'}`;
            const theatreName = show.theatre ? (show.theatre.theatreName || show.theatre.name) : `Theater ID Ref: ${show.theatreId || 'undefined'}`;

            tr.innerHTML = `
                <td class="p-3 font-mono text-purple-400">${index + 1}</td>
                <td class="p-3 font-bold text-white">${movieName}</td>
                <td class="p-3 text-slate-300">${theatreName}</td>
                <td class="p-3 text-cyan-400 font-semibold">${show.showTime || show.time || 'N/A'}</td>
                <td class="p-3 text-right">
                    <button onclick="deleteShowScheduleNode(${show.id})" class="text-xs font-bold text-rose-400 hover:underline">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error("Scheduler lookup mapping logs pipeline block array context:", error);
    }
}

async function dispatchNewShowSchedule(event) {
    event.preventDefault();
    const payload = {

        movie: {
            id: parseInt(
                document.getElementById('sMovieId').value
            )
        },

        theatre: {
            id: parseInt(
                document.getElementById('sTheatreId').value
            )
        },
        showTime:
            document.getElementById('sTime').value
    };
    console.log(payload);


    try {
        const response = await fetch('http://localhost:8081/shows', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            document.getElementById('showForm').reset();
            loadLiveSchedulesTimeline();
        }
    } catch (error) {
        console.error("Scheduler write operation execution failure runtime context:", error);
    }
}

async function deleteShowScheduleNode(id) {
    if (!confirm("Are you sure you want to drop this show scheduling record timeline module?")) return;
    try {
        const response = await fetch(`http://localhost:8081/shows/${id}`, { method: 'DELETE' });
        if (response.ok) {
            loadLiveSchedulesTimeline();
        }
    } catch (error) {
        console.error("Deletion cycle interrupted stack trace logs:", error);
    }
}