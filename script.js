// Check for premium status from localStorage
let isPremium = localStorage.getItem('isPremium') === 'true';

// Elements
const qrForm = document.getElementById('qr-form');
const typeSelect = document.getElementById('type');
const contentInput = document.getElementById('content');
const clearBtn = document.getElementById('clear-btn');
const qrCodeDiv = document.getElementById('qr-code');
const loadingDiv = document.getElementById('loading');
const errorP = document.getElementById('error');
const downloadBtn = document.getElementById('download-btn');
const premiumBtn = document.getElementById('premium-btn');
const premiumStatus = document.getElementById('premium-status');

// Update premium UI
function updatePremiumUI() {
    if (isPremium) {
        premiumBtn.style.display = 'none';
        premiumStatus.textContent = 'Premium Unlocked: Watermark removed.';
    } else {
        premiumStatus.textContent = '';
    }
}
updatePremiumUI();

// Simulate payment
premiumBtn.addEventListener('click', () => {
    // Simulate success
    alert('Payment simulated successfully! Premium unlocked.');
    isPremium = true;
    localStorage.setItem('isPremium', 'true');
    updatePremiumUI();
    generateQR(); // Regenerate without watermark
});

// Generate QR function
function generateQR() {
    const type = typeSelect.value;
    const content = contentInput.value.trim();

    // Clear previous
    qrCodeDiv.innerHTML = '';
    errorP.textContent = '';
    downloadBtn.disabled = true;

    if (!content) {
        errorP.textContent = 'Please enter content.';
        return;
    }

    // Validate based on type
    let qrValue;
    switch (type) {
        case 'url':
            if (!/^https?:\/\//i.test(content)) {
                qrValue = 'https://' + content;
            } else {
                qrValue = content;
            }
            if (!isValidUrl(qrValue)) {
                errorP.textContent = 'Invalid URL.';
                return;
            }
            break;
        case 'email':
            qrValue = `mailto:${content}`;
            if (!isValidEmail(content)) {
                errorP.textContent = 'Invalid email.';
                return;
            }
            break;
        case 'phone':
            qrValue = `tel:${content}`;
            if (!isValidPhone(content)) {
                errorP.textContent = 'Invalid phone number.';
                return;
            }
            break;
        case 'text':
            qrValue = content;
            break;
    }

    loadingDiv.style.display = 'block';
    qrCodeDiv.style.opacity = '0.5';

    // Generate QR
    new QRCode(qrCodeDiv, {
        text: qrValue,
        width: 256,
        height: 256,
        colorDark: "#e0e0e0",
        colorLight: "#121212",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Wait for QR to render
    setTimeout(() => {
        addWatermarkIfNeeded();
        loadingDiv.style.display = 'none';
        qrCodeDiv.style.opacity = '1';
        downloadBtn.disabled = false;
    }, 100);
}

// Add watermark if not premium
function addWatermarkIfNeeded() {
    if (isPremium) return;

    const canvas = qrCodeDiv.querySelector('canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.font = '14px Inter';
    ctx.fillStyle = '#4a6fa5';
    ctx.textAlign = 'center';
    ctx.fillText('Generated with QR Tool', canvas.width / 2, canvas.height - 10);
}

// Download handler
downloadBtn.addEventListener('click', () => {
    const canvas = qrCodeDiv.querySelector('canvas');
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'qr-code.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});

// Validation helpers
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^\+?[\d\s-]{7,}$/.test(phone);
}

// Event listeners
contentInput.addEventListener('input', generateQR);
typeSelect.addEventListener('change', generateQR);

clearBtn.addEventListener('click', () => {
    contentInput.value = '';
    qrCodeDiv.innerHTML = '';
    errorP.textContent = '';
    downloadBtn.disabled = true;
});

// Initial generate if content exists
if (contentInput.value) generateQR();


// Collapsible Instructions Section
const instructionsToggle = document.querySelector('.instructions-toggle');
const instructionsContent = document.querySelector('.instructions-content');
const toggleIndicator = document.querySelector('.toggle-indicator');

if (instructionsToggle) {
    instructionsToggle.addEventListener('click', () => {
        const expanded = instructionsToggle.getAttribute('aria-expanded') === 'true';
        instructionsToggle.setAttribute('aria-expanded', !expanded);
    });
}