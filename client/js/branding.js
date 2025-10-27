// Custom Branding Module
const BRANDING_KEY = 'customBranding';

function loadBranding() {
    const branding = JSON.parse(localStorage.getItem(BRANDING_KEY) || '{}');
    
    if (branding.logo) {
        const logos = document.querySelectorAll('.sidebar-header h2');
        logos.forEach(logo => {
            logo.innerHTML = `<img src="${branding.logo}" alt="Logo" style="height:40px"> ${branding.name || 'AI Inventory'}`;
        });
    }
    
    if (branding.primaryColor) {
        document.documentElement.style.setProperty('--primary-color', branding.primaryColor);
    }
    
    if (branding.secondaryColor) {
        document.documentElement.style.setProperty('--secondary-color', branding.secondaryColor);
    }
}

function saveBranding(branding) {
    localStorage.setItem(BRANDING_KEY, JSON.stringify(branding));
    loadBranding();
}

function showBrandingSettings() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Custom Branding</h3>
            <div class="form-group">
                <label>Institute Name</label>
                <input type="text" id="brandName" class="form-control" placeholder="Your Institute">
            </div>
            <div class="form-group">
                <label>Logo URL</label>
                <input type="text" id="brandLogo" class="form-control" placeholder="https://...">
            </div>
            <div class="form-group">
                <label>Primary Color</label>
                <input type="color" id="brandPrimary" class="form-control" value="#667eea">
            </div>
            <div class="form-group">
                <label>Secondary Color</label>
                <input type="color" id="brandSecondary" class="form-control" value="#764ba2">
            </div>
            <div class="form-actions">
                <button class="btn btn-primary" onclick="applyBranding()">Apply</button>
                <button class="btn btn-outline" onclick="this.closest('.modal').remove()">Cancel</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function applyBranding() {
    const branding = {
        name: document.getElementById('brandName').value,
        logo: document.getElementById('brandLogo').value,
        primaryColor: document.getElementById('brandPrimary').value,
        secondaryColor: document.getElementById('brandSecondary').value
    };
    saveBranding(branding);
    document.querySelector('.modal').remove();
    showToast('Branding updated successfully!', 'success');
}

document.addEventListener('DOMContentLoaded', loadBranding);

window.showBrandingSettings = showBrandingSettings;
window.applyBranding = applyBranding;