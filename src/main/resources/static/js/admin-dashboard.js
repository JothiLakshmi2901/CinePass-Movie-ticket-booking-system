document.addEventListener("DOMContentLoaded", () => {
    // Page clear load metadata triggers automatic live updates configurations counter engine
    fetchLiveTerminalOverviewCounters();
});

async function fetchLiveTerminalOverviewCounters() {
    try {
        // 1. Fetch total consolidated financial revenues from dynamic bookings API endpoints tracking metrics ledger
        const revenueResponse = await fetch('http://localhost:8081/bookings/revenue');
        const revenueData = await revenueResponse.json();

        // Summing values arrays calculation loop pipeline mapping nodes parameters matrix trace
        let totalAggregatedRevenue = 0;
        if(Array.isArray(revenueData)) {
            revenueData.forEach(item => {
                totalAggregatedRevenue += (item.totalRevenue || item.revenue || 0);
            });
        }
        document.getElementById('dashboardRevenue').innerText = `₹${totalAggregatedRevenue.toFixed(2)}`;

        // 2. Fetch active rows movie records sequence data blocks from repository endpoints
        const moviesResponse = await fetch('http://localhost:8081/movies');
        const moviesList = await moviesResponse.json();
        document.getElementById('dashboardMoviesCount').innerText = `${moviesList.length} Units`;

        // 3. Fetch operational enterprise system multiplex profiles allocations listings matrix logs terminal arrays
        const theatresResponse = await fetch('http://localhost:8081/theatres');
        const theatresList = await theatresResponse.json();
        document.getElementById('dashboardTheatresCount').innerText = `${theatresList.length} Units`;

    } catch (error) {
        console.error("Critical dashboard counter synchronization system crash logic code log context:", error);
    }
}