// QR Code Scanner and Generator
function generateQRCode(itemId, itemName) {
    const qrData = JSON.stringify({ id: itemId, name: itemName, type: 'inventory' });
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
}

function showQRCode(itemId, itemName) {
    const qrUrl = generateQRCode(itemId, itemName);
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>QR Code for ${itemName}</h3>
            <img src="${qrUrl}" alt="QR Code">
            <button onclick="this.closest('.modal').remove()">Close</button>
        </div>
    `;
    document.body.appendChild(modal);
}

function scanQRCode() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.onchange = (e) => {
        const file = e.target.files[0];
        // Process QR code from image
        alert('QR scanning feature - integrate with library like html5-qrcode');
    };
    input.click();
}

window.generateQRCode = generateQRCode;
window.showQRCode = showQRCode;
window.scanQRCode = scanQRCode;