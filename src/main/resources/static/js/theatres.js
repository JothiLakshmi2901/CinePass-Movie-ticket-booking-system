document.addEventListener("DOMContentLoaded", () => {
    fetchActiveTheatresRecords();
});

async function fetchActiveTheatresRecords() {
    try {
        const response = await fetch('http://localhost:8081/theatres');
        const theatres = await response.json();
        
        const tbody = document.getElementById('theatreTableBodyList');
        tbody.innerHTML = '';

        // FIXED: Added (t, index) loop parameter to render consecutive Serial numbers
        theatres.forEach((t, index) => {
            const tr = document.createElement('tr');
            tr.className = "hover:bg-slate-900/40 transition border-b border-slate-800";
            tr.innerHTML = `
                <td class="p-3 font-mono text-cyan-400">${index + 1}</td>
                <td class="p-3 font-bold text-white">${t.theatreName || t.name}</td>
                <td class="p-3 text-slate-400">${t.location}</td>
                <td class="p-3 text-right space-x-2">
                    <button onclick="editTheatreNode(${t.id}, '${t.theatreName || t.name}', '${t.location}')" class="text-xs font-bold text-cyan-400 hover:underline">Edit</button>
                    <button onclick="deleteTheatreNode(${t.id})" class="text-xs font-bold text-rose-400 hover:underline">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error("Infrastructure lookup failure matrix log:", error);
    }
}

async function handleTheatreSubmitForm(event) {
    event.preventDefault();
    const id = document.getElementById('theatreIdInput').value;
    const name = document.getElementById('tName').value;
    const loc = document.getElementById('tLocation').value;

    const payload = { theatreName: name, location: loc };

    let url = 'http://localhost:8081/theatres';
    let method = 'POST';

    if (id) {
        url = `http://localhost:8081/theatres/${id}`;
        method = 'PUT';
    }

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            document.getElementById('theatreForm').reset();
            document.getElementById('theatreIdInput').value = '';
            fetchActiveTheatresRecords();
        }
    } catch (error) {
        console.error("Data tracking process constraint block error:", error);
    }
}

function editTheatreNode(id, name, location) {
    document.getElementById('theatreIdInput').value = id;
    document.getElementById('tName').value = name;
    document.getElementById('tLocation').value = location;
}

async function deleteTheatreNode(id) {
    if (!confirm("Are you sure you want to drop this theater record instance framework structure?")) return;
    try {
        await fetch(`http://localhost:8081/theatres/${id}`, { method: 'DELETE' });
        fetchActiveTheatresRecords();
    } catch (error) {
        console.error("Deletion lifecycle aborted anomaly stack trace:", error);
    }
}

function changeLocation() {

    const location =
        document.getElementById("locationSelect").value;

    localStorage.setItem(
        "selectedLocation",
        location
    );

    loadMovies();
}