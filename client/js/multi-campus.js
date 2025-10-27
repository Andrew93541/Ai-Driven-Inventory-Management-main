// Multi-Campus Support
const API_BASE_URL = `http://${window.location.hostname}:${window.location.port}/api`;

let currentCampus = localStorage.getItem('selectedCampus') || 'main';

function switchCampus(campusId) {
    currentCampus = campusId;
    localStorage.setItem('selectedCampus', campusId);
    location.reload();
}

function createCampusSelector() {
    const campuses = [
        { id: 'main', name: 'Main Campus' },
        { id: 'north', name: 'North Campus' },
        { id: 'south', name: 'South Campus' }
    ];
    
    const selector = document.createElement('select');
    selector.id = 'campusSelector';
    selector.className = 'form-control';
    
    campuses.forEach(campus => {
        const option = document.createElement('option');
        option.value = campus.id;
        option.textContent = campus.name;
        option.selected = campus.id === currentCampus;
        selector.appendChild(option);
    });
    
    selector.addEventListener('change', (e) => switchCampus(e.target.value));
    
    return selector;
}

function getCampusFilter() {
    return currentCampus;
}

async function loadCampusData() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_BASE_URL}/items?campus=${currentCampus}`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return await res.json();
}

document.addEventListener('DOMContentLoaded', () => {
    const topBar = document.querySelector('.top-bar-left');
    if (topBar) {
        topBar.appendChild(createCampusSelector());
    }
});

window.switchCampus = switchCampus;
window.getCampusFilter = getCampusFilter;
window.loadCampusData = loadCampusData;