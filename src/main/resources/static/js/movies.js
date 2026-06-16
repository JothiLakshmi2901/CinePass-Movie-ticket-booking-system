document.addEventListener("DOMContentLoaded", () => {
    fetchAdminMoviesRecords();
});

// 1. Fetch Existing Grid Matrix Records and Populate UI
async function fetchAdminMoviesRecords() {
    try {
        const response = await fetch('http://localhost:8081/movies');
        const movies = await response.json();

        const tableBody = document.getElementById('movieRegistryTableBody');
        tableBody.innerHTML = '';

        movies.forEach((movie, index) => {
            const row = document.createElement('tr');
            row.className = "hover:bg-slate-900/40 transition border-b border-slate-800";

            // Safe single quote sanitization string text escape replacements mapping filters template bounds
            const safeName = movie.movieName.replace(/'/g, "\\'");
            const safeGenre = movie.genre.replace(/'/g, "\\'");
            const safeLang = movie.language.replace(/'/g, "\\'");

            row.innerHTML = `
                <td class="p-3 font-mono text-indigo-400">${index + 1}</td>
                <td class="p-3 font-bold text-white">${movie.movieName}</td>
                <td class="p-3 text-slate-400">${movie.genre}</td>
                <td class="p-3 text-cyan-400">${movie.language}</td>
                <td class="p-3 text-right space-x-2">
                    <button onclick="editMovieNode(${movie.id}, '${safeName}', '${safeGenre}', '${safeLang}')" class="text-xs font-bold text-cyan-400 hover:underline">Edit</button>
                    <button onclick="deleteMovieNode(${movie.id})" class="text-xs font-bold text-rose-400 hover:underline">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error("Failed parsing database records matrix:", error);
    }
}

// 2. Form Submission Handling (POST write / PUT overwrite structural routing)
async function submitNewMovieEntity(event) {
    event.preventDefault();

    // Strict value conversion extraction layer context parameters logic bounds
    const idInput = document.getElementById('movieIdInput');
    const id = idInput ? idInput.value : '';

    const payload = {
        movieName: document.getElementById('mName').value.trim(),
        genre: document.getElementById('mGenre').value.trim(),
        language: document.getElementById('mLang').value.trim(),
        duration: 120 // Default fallback integer constraint mapping pattern
    };

    let url = 'http://localhost:8081/movies';
    let method = 'POST';

    // Conditional evaluation mapping pipeline swaps to PUT only if ID exists explicitly in hidden fields
    if (id && id.trim() !== '') {
        url = `http://localhost:8081/movies/${parseInt(id)}`;
        method = 'PUT';
    }

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            document.getElementById('addMovieForm').reset();
            if(idInput) idInput.value = ''; // Clean cached reference instantly!

            // Switch form button text visual status layouts back to default schema state view
            const submitBtn = document.querySelector('#addMovieForm button[type="submit"]');
            if(submitBtn) submitBtn.innerText = "Write Movie Object Sequence";

            fetchAdminMoviesRecords(); // Reload grid layout
        } else {
            console.error("Server endpoint rejected payload schema parameters block status:", response.status);
        }
    } catch (error) {
        console.error("Movie write exception stack trace:", error);
    }
}

// 3. UI Form Node Fields Population
function editMovieNode(id, name, genre, lang) {
    const idInput = document.getElementById('movieIdInput');
    if(idInput) idInput.value = id;

    document.getElementById('mName').value = name;
    document.getElementById('mGenre').value = genre;
    document.getElementById('mLang').value = lang;

    const submitBtn = document.querySelector('#addMovieForm button[type="submit"]');
    if(submitBtn) submitBtn.innerText = "Update Movie Struct Entity";
}

// 4. Delete Core Trigger Action Mappings
async function deleteMovieNode(id) {
    if (!confirm("Are you sure you want to completely erase this movie index record data metadata packet?")) return;
    try {
        const response = await fetch(`http://localhost:8081/movies/${id}`, { method: 'DELETE' });
        if (response.ok) {
            fetchAdminMoviesRecords();
        } else {
            alert("Cannot delete movie! Cascade dependency check failures or constraint lock block elements active.");
        }
    } catch (error) {
        console.error("Deletion lifecycle constraint abort trace:", error);
    }
}