function executeAdminAuth(event) {
    event.preventDefault();
    const user = document.getElementById('adminUser').value;
    const pass = document.getElementById('adminPass').value;

    if (user === "admin" && pass === "root") {
        localStorage.setItem("adminAuthenticated", "true");
        window.location.href = "admin-dashboard.html";
    } else {
        alert("Invalid identity tokens or encrypted access ciphers mismatch.");
    }
}

// Guard interceptor pipeline script block checker executed on routing context fields entry points
if (window.location.pathname.includes('admin-dashboard.html') ||
    window.location.pathname.includes('movies.html') ||
    window.location.pathname.includes('theatres.html') ||
    window.location.pathname.includes('shows.html')) {
        if(localStorage.getItem("adminAuthenticated") !== "true") {
            window.location.href = "admin-login.html";
        }
}