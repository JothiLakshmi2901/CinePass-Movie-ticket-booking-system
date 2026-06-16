let activeViewContext = 'movies';

document.addEventListener("DOMContentLoaded", () => {
    const cachedLocation = localStorage.getItem("selectedLocation") || "";
    const locSelect = document.getElementById("locationSelect");
    if (locSelect) {
        locSelect.value = cachedLocation;
    }

    // Dynamic UI states highlighting sync execution triggers
    updateNavbarVisualHighlights();
    refreshNavbarAuthIndicator();

    initializeDashboardView();
});

// FIXED ACTION METHOD: Safely manages active state colors dynamically across navigation paths
function updateNavbarVisualHighlights() {
    const btnMovies = document.getElementById('navBtnMovies');
    const btnTheatres = document.getElementById('navBtnTheatres');

    if(!btnMovies || !btnTheatres) return;

    // Reset default text layout configurations styles first
    btnMovies.classList.remove('text-indigo-600', 'text-slate-600');
    btnTheatres.classList.remove('text-indigo-600', 'text-slate-600');

    if (activeViewContext === 'theatres') {
        btnTheatres.classList.add('text-indigo-600');
        btnMovies.classList.add('text-slate-600', 'hover:text-indigo-600');
    } else {
        btnMovies.classList.add('text-indigo-600');
        btnTheatres.classList.add('text-slate-600', 'hover:text-indigo-600');
    }
}

function refreshNavbarAuthIndicator() {
    const authWrapper = document.getElementById('userAuthNavbarBlock');
    if(!authWrapper) return;

    const isLoggedIn = localStorage.getItem("userLoggedIn") === "true";

    // FIXED IMPLEMENTATION BLOCK: Injected requested user icon structure parameters seamlessly
    if (isLoggedIn) {
        authWrapper.innerHTML = `
            <button onclick="logoutUserSession()" class="text-rose-600 hover:text-rose-700 transition flex items-center gap-1.5">
                <i class="fa-solid fa-right-from-bracket"></i> Logout
            </button>
        `;
    } else {
        authWrapper.innerHTML = `
            <a href="user-login.html" class="text-slate-600 hover:text-indigo-600 transition flex items-center gap-1.5">
                <i class="fa-solid fa-user"></i> Login
            </a>
        `;
    }
}

function logoutUserSession() {
    localStorage.removeItem("userLoggedIn");
    refreshNavbarAuthIndicator();
    initializeDashboardView();
}

function initializeDashboardView() {
    if (activeViewContext === 'theatres') {
        loadLocationSpecificTheatres();
    } else {
        const allButton = document.querySelector('#genreFilters button:first-child');
        loadAllActiveShows(allButton);
    }
}

async function loadAllActiveShows(element = null) {
    try {
        const response = await fetch('http://localhost:8081/shows');
        const shows = await response.json();
        const selectedLocation = localStorage.getItem("selectedLocation") || "";

        let filteredShows = shows;
        if (selectedLocation && selectedLocation.trim() !== "") {
            filteredShows = shows.filter(show =>
                show.theatre &&
                show.theatre.location &&
                show.theatre.location.toLowerCase().includes(selectedLocation.toLowerCase())
            );
        }
        renderShowGrid(filteredShows);
        if (element) resetFilterButtons(element);
    } catch(error) {
        console.error(error);
    }
}

async function filterGenre(genre, element) {
    try {
        const response = await fetch('http://localhost:8081/shows');
        const shows = await response.json();
        const selectedLocation = localStorage.getItem("selectedLocation") || "";

        const filteredShows = shows.filter(show => {
            const matchesLocation = (!selectedLocation || selectedLocation.trim() === "") ||
                (show.theatre && show.theatre.location && show.theatre.location.toLowerCase().includes(selectedLocation.toLowerCase()));
            const matchesGenre = show.movie && show.movie.genre && show.movie.genre.toLowerCase().includes(genre.toLowerCase());
            return matchesLocation && matchesGenre;
        });
        renderShowGrid(filteredShows);
        resetFilterButtons(element);
    } catch(error) {
        console.error(error);
    }
}

async function searchMovies() {
    const query = document.getElementById('movieSearchInput').value.trim().toLowerCase();
    if (!query) { initializeDashboardView(); return; }
    try {
        const response = await fetch('http://localhost:8081/shows');
        const shows = await response.json();
        const selectedLocation = localStorage.getItem("selectedLocation") || "";

        const filteredShows = shows.filter(show => {
            const matchesLocation = (!selectedLocation || selectedLocation.trim() === "") ||
                (show.theatre && show.theatre.location && show.theatre.location.toLowerCase().includes(selectedLocation.toLowerCase()));
            const matchesName = show.movie && show.movie.movieName && show.movie.movieName.toLowerCase().includes(query);
            return matchesLocation && matchesName;
        });
        renderShowGrid(filteredShows);
    } catch(error) {
        console.error(error);
    }
}

async function loadLocationSpecificTheatres() {
    try {
        const response = await fetch('http://localhost:8081/theatres');
        const theatres = await response.json();
        const selectedLocation = localStorage.getItem("selectedLocation") || "";
        let filteredTheatres = theatres;
        if (selectedLocation && selectedLocation.trim() !== "") {
            filteredTheatres = theatres.filter(t => (t.location || "").toLowerCase().includes(selectedLocation.toLowerCase()));
        }
        renderTheatreGrid(filteredTheatres, selectedLocation);
    } catch (error) {
        console.error(error);
    }
}

function renderShowGrid(shows) {
    const container = document.getElementById('movie-grid-container');
    container.innerHTML = '';

    if (shows.length === 0) {
        container.innerHTML = `<div class="text-slate-400 col-span-full text-center py-12 font-medium bg-white rounded-3xl border border-slate-100 shadow-sm"><i class="fa-solid fa-triangle-exclamation text-indigo-500 text-xl mb-2 block"></i>No active movie shows found mapping criteria inside current domain bounds.</div>`;
        return;
    }

    shows.forEach(show => {
        const movieName = show.movie ? show.movie.movieName : "Unknown Movie";
        const genre = show.movie ? show.movie.genre : "General";
        const language = show.movie ? show.movie.language : "N/A";
        const theatreName = show.theatre ? (show.theatre.theatreName || show.theatre.name) : "Multiplex Screen";
        const location = show.theatre ? show.theatre.location : "Main City Branch";
        const time = show.showTime || "Standard Time";

        const card = document.createElement('div');
        card.className = "bg-white rounded-3xl overflow-hidden border border-purple-100/60 shadow-md hover:shadow-2xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between";
        card.innerHTML = `
            <div class="p-5">
                <div class="flex justify-between items-start gap-2 mb-3">
                    <h4 class="text-lg font-black text-slate-800 leading-tight">${movieName}</h4>
                    <span class="text-white whitespace-nowrap font-mono text-[11px] font-bold bg-indigo-600 px-2 py-0.5 rounded-md shadow flex items-center gap-1"><i class="fa-solid fa-clock"></i> ${time}</span>
                </div>
                <p class="text-slate-500 font-bold text-xs mb-3">🗣️ Language: <span class="text-slate-800">${language}</span></p>
                <span class="border border-indigo-200 bg-indigo-50/40 text-indigo-600 text-[9px] font-extrabold px-2 py-1 rounded-md uppercase tracking-wider">${genre}</span>
                <div class="mt-5 pt-3.5 border-t border-slate-100 space-y-1.5">
                    <div class="flex items-center text-slate-700 text-[12px] font-semibold">
                        <i class="fa-solid fa-film mr-2 text-indigo-500 text-xs"></i> ${theatreName}
                    </div>
                    <div class="flex items-center text-[12px] text-slate-400 font-medium">
                        <i class="fa-solid fa-location-dot text-rose-500 mr-2 text-xs"></i> ${location}
                    </div>
                </div>
            </div>
            <div class="p-5 pt-0">
                <button onclick="handleBookingNavigation(${show.id})" class="w-full text-center bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-bold py-3 rounded-xl block transition shadow-lg text-xs">Book Tickets</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function handleBookingNavigation(showId) {
    const isLoggedIn = localStorage.getItem("userLoggedIn") === "true";

    if (isLoggedIn) {
        window.location.href = `booking.html?showId=${showId}`;
    } else {
        localStorage.setItem("redirectShowIdCache", showId);
        window.location.href = "user-login.html";
    }
}

function renderTheatreGrid(theatres, locationLabel) {
    const container = document.getElementById('movie-grid-container');
    container.innerHTML = '';
    if (theatres.length === 0) {
        container.innerHTML = `<div class="text-slate-400 col-span-full text-center py-12 font-medium bg-white rounded-3xl border border-slate-100 shadow-sm"><i class="fa-solid fa-building-circle-exclamation text-indigo-500 text-xl mb-2 block"></i>No active operating infrastructure theatres profiles found mapped inside ${locationLabel || 'the database memory sequence'}.</div>`;
        return;
    }
    theatres.forEach(t => {
        const card = document.createElement('div');
        card.className = "bg-white rounded-3xl p-6 border border-slate-100 shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-base mb-4 shadow-sm"><i class="fa-solid fa-building-shield"></i></div>
                <h4 class="text-lg font-black text-slate-900 mb-1 leading-tight">${t.theatreName || t.name}</h4>
                <p class="text-slate-400 font-medium text-xs mb-4 flex items-center gap-1.5"><i class="fa-solid fa-map-pin text-rose-400"></i> ${t.location || 'Main City Branch'}</p>
                <div class="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg w-fit flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Active Hardware Multiplex</div>
            </div>
            <button onclick="activeViewContext='movies'; document.getElementById('locationSelect').value='${t.location}'; changeLocation();" class="mt-6 w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl transition">View Live Shows Schedule</button>
        `;
        container.appendChild(card);
    });
}

function switchViewContext(contextType) {
    activeViewContext = contextType;

    // Core highlight execution trigger on context adjustments
    updateNavbarVisualHighlights();

    const genreFiltersBar = document.getElementById('genreFiltersWrapper');
    const viewHeading = document.getElementById('dynamicViewHeading');
    const viewSubtext = document.getElementById('dynamicViewSubtext');
    const searchBar = document.getElementById('searchBarWrapper');

    if (contextType === 'theatres') {
        if(genreFiltersBar) genreFiltersBar.classList.add('hidden');
        if(searchBar) searchBar.classList.add('hidden');
        if(viewHeading) viewHeading.innerText = "Partner Theatres Matrix";
        if(viewSubtext) viewSubtext.innerText = "Discover operational cinema hardware nodes multiplex networks hosting entertainment blocks.";
    } else {
        if(genreFiltersBar) genreFiltersBar.classList.remove('hidden');
        if(searchBar) searchBar.classList.remove('hidden');
        if(viewHeading) viewHeading.innerText = "Currently Screening";
        if(viewSubtext) viewSubtext.innerText = "Select from premium theater screens listing live blockbusters matching criteria context metrics.";
    }
    initializeDashboardView();
}

function resetFilterButtons(activeButton) {
    if (!activeButton) return;
    const buttons = document.querySelectorAll('#genreFilters button');
    buttons.forEach(btn => {
        btn.classList.remove('bg-indigo-600', 'text-white');
        btn.classList.add('text-slate-500');
    });
    activeButton.classList.remove('text-slate-500');
    activeButton.classList.add('bg-indigo-600', 'text-white');
}

function changeLocation() {
    const location = document.getElementById("locationSelect").value;
    if(location) { localStorage.setItem("selectedLocation", location); }
    else { localStorage.removeItem("selectedLocation"); }
    initializeDashboardView();
}