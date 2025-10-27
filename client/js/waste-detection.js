// Waste Detection AI Module
const API_BASE_URL = `http://${window.location.hostname}:${window.location.port}/api`;

async function detectWaste() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/waste-detection`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    displayWasteAlerts(data);
}

function displayWasteAlerts(data) {
    const alerts = data.alerts || [];
    const container = document.getElementById('wasteAlerts');
    if (!container) return;
    
    container.innerHTML = alerts.map(alert => `
        <div class="alert alert-${alert.severity}">
            <i class="fas fa-exclamation-triangle"></i>
            <div>
                <strong>${alert.item}</strong>
                <p>${alert.message}</p>
                <small>Last used: ${alert.lastUsed} days ago</small>
            </div>
        </div>
    `).join('');
}

function analyzeWaste(items) {
    const waste = [];
    const now = Date.now();
    const thirtyDays = 30 * 24 * 60 * 60 * 1000;
    
    items.forEach(item => {
        const lastUsed = new Date(item.lastUsed || item.updatedAt);
        const daysSinceUse = (now - lastUsed) / (24 * 60 * 60 * 1000);
        
        if (daysSinceUse > 90 && item.quantity > 0) {
            waste.push({
                item: item.name,
                severity: 'high',
                message: 'Underutilized for 90+ days',
                lastUsed: Math.floor(daysSinceUse)
            });
        } else if (item.expiryDate && new Date(item.expiryDate) < new Date()) {
            waste.push({
                item: item.name,
                severity: 'critical',
                message: 'Item expired',
                lastUsed: 0
            });
        }
    });
    
    return waste;
}

window.detectWaste = detectWaste;
window.analyzeWaste = analyzeWaste;