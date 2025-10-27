// Offline Mode with Sync
const OFFLINE_QUEUE = 'offlineQueue';

function isOnline() {
    return navigator.onLine;
}

function saveOffline(action, data) {
    const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE) || '[]');
    queue.push({ action, data, timestamp: Date.now() });
    localStorage.setItem(OFFLINE_QUEUE, JSON.stringify(queue));
    showToast('Saved offline. Will sync when online.', 'info');
}

async function syncOfflineData() {
    if (!isOnline()) return;
    
    const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE) || '[]');
    if (queue.length === 0) return;
    
    const token = localStorage.getItem('token');
    const API_BASE_URL = `http://${window.location.hostname}:${window.location.port}/api`;
    
    for (const item of queue) {
        try {
            await fetch(`${API_BASE_URL}/${item.action}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(item.data)
            });
        } catch (err) {
            console.error('Sync failed:', err);
            return;
        }
    }
    
    localStorage.setItem(OFFLINE_QUEUE, '[]');
    showToast('Offline data synced successfully!', 'success');
}

window.addEventListener('online', syncOfflineData);
window.addEventListener('offline', () => {
    showToast('You are offline. Changes will be saved locally.', 'warning');
});

window.saveOffline = saveOffline;
window.syncOfflineData = syncOfflineData;