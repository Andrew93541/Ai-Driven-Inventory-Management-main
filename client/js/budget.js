// Budget Optimization Module
const API_BASE_URL = `http://${window.location.hostname}:${window.location.port}/api`;

async function loadBudgetData() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/budget`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    displayBudgetAnalysis(data);
}

function displayBudgetAnalysis(data) {
    const container = document.getElementById('budgetContent');
    if (!container) return;
    
    container.innerHTML = `
        <div class="overview-grid">
            <div class="overview-card">
                <div class="card-header">
                    <span class="card-title">Total Spending</span>
                    <div class="card-icon blue"><i class="fas fa-dollar-sign"></i></div>
                </div>
                <div class="card-value">$${data.totalSpending || 0}</div>
            </div>
            <div class="overview-card">
                <div class="card-header">
                    <span class="card-title">Budget Remaining</span>
                    <div class="card-icon green"><i class="fas fa-piggy-bank"></i></div>
                </div>
                <div class="card-value">$${data.remaining || 0}</div>
            </div>
            <div class="overview-card">
                <div class="card-header">
                    <span class="card-title">Cost Savings</span>
                    <div class="card-icon orange"><i class="fas fa-chart-line"></i></div>
                </div>
                <div class="card-value">$${data.savings || 0}</div>
            </div>
        </div>
        <div class="chart-card">
            <h3>Budget Recommendations</h3>
            <ul id="budgetRecommendations"></ul>
        </div>
    `;
    
    const recommendations = data.recommendations || [
        'Switch to bulk purchasing for 15% savings',
        'Reduce lab equipment orders by 10%',
        'Consider refurbished items for non-critical equipment'
    ];
    
    const list = document.getElementById('budgetRecommendations');
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        list.appendChild(li);
    });
}

window.loadBudgetData = loadBudgetData;