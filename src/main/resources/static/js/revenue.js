document.addEventListener("DOMContentLoaded", () => {
    fetchFinancialAuditMetrics();
});

async function fetchFinancialAuditMetrics() {
    try {
        const response = await fetch('http://localhost:8081/bookings/revenue');
        const revenueReportList = await response.json();
        
        const tbody = document.getElementById('revenueAuditTableBody');
        tbody.innerHTML = '';

        if(revenueReportList.length === 0) {
            tbody.innerHTML = `<tr><td colspan="2" class="p-4 text-center text-slate-600">Zero transactional balances recorded in the current active framework logs.</td></tr>`;
            return;
        }

        revenueReportList.forEach(report => {
            const tr = document.createElement('tr');
            tr.className = "hover:bg-slate-900/40 transition border-b border-slate-800";
            tr.innerHTML = `
                <td class="p-4 text-slate-300 font-bold">${report.movieName || 'Movie Aggregate Node ID: ' + report.movieId}</td>
                <td class="p-4 text-emerald-400 font-bold text-lg">₹${report.totalRevenue.toFixed(2)}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error("Financial analytics engine telemetry lookup blockage stack traces:", error);
    }
}