// Initialize particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = Math.random() * 3 + 2 + 'px';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 15 + 15) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Simulate real-time data updates
function updateActivityData() {
    // Temperature simulation
    const temp = Math.floor(Math.random() * 30) + 15; // 15-45°C
    const tempCard = document.getElementById('temperatureCard');
    const tempValue = document.getElementById('temperatureValue');

    tempValue.textContent = temp;

    // Remove all temperature classes
    tempCard.className = tempCard.className.replace(/temp-\w+/g, '');

    if (temp < 20) {
        tempCard.classList.add('temp-cold');
    } else if (temp > 35) {
        tempCard.classList.add('temp-hot');
    } else {
        tempCard.classList.add('temp-moderate');
    }

    // Soil health simulation
    const soilHealthValues = [
        { status: 'Poor', ph: '5.2', class: 'soil-poor' },
        { status: 'Fair', ph: '6.1', class: 'soil-fair' },
        { status: 'Good', ph: '6.8', class: 'soil-good' }
    ];

    const randomSoil = soilHealthValues[Math.floor(Math.random() * soilHealthValues.length)];
    const soilCard = document.getElementById('soilCard');
    const soilValue = document.getElementById('soilValue');

    soilCard.className = soilCard.className.replace(/soil-\w+/g, '');
    soilCard.classList.add(randomSoil.class);
    soilValue.textContent = randomSoil.status;
    soilCard.querySelector('.activity-unit').textContent = `pH ${randomSoil.ph}`;

    // Crop health simulation
    const cropHealthValues = [
        { status: 'Poor', growth: '45%', class: 'crop-poor' },
        { status: 'Fair', growth: '68%', class: 'crop-fair' },
        { status: 'Excellent', growth: '95%', class: 'crop-excellent' }
    ];

    const randomCrop = cropHealthValues[Math.floor(Math.random() * cropHealthValues.length)];
    const cropCard = document.getElementById('cropCard');
    const cropValue = document.getElementById('cropValue');

    cropCard.className = cropCard.className.replace(/crop-\w+/g, '');
    cropCard.classList.add(randomCrop.class);
    cropValue.textContent = randomCrop.status;
    cropCard.querySelector('.activity-unit').textContent = `${randomCrop.growth} Growth`;

    // Weather simulation
    const weatherConditions = [
        { status: 'Clear', desc: 'Sunny Day', class: 'weather-clear', icon: '☀️' },
        { status: 'Cloudy', desc: 'Overcast', class: 'weather-cloudy', icon: '☁️' },
        { status: 'Rainy', desc: 'Light Rain', class: 'weather-rainy', icon: '🌧️' }
    ];

    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    const weatherCard = document.getElementById('weatherCard');
    const weatherValue = document.getElementById('weatherValue');

    weatherCard.className = weatherCard.className.replace(/weather-\w+/g, '');
    weatherCard.classList.add(randomWeather.class);
    weatherValue.textContent = randomWeather.status;
    weatherCard.querySelector('.activity-unit').textContent = randomWeather.desc;
    weatherCard.querySelector('.activity-icon').textContent = randomWeather.icon;
}

// Navigation functions
function navigateToWeather() {
    console.log('Navigating to Weather page...');
    showNotification('Opening Weather Monitoring...', 'info');
}

function navigateToSoil() {
    console.log('Navigating to Soil Analysis page...');
    showNotification('Opening Soil Analysis...', 'success');
}

function navigateToSchemes() {
    console.log('Navigating to Government Schemes page...');
    showNotification('Opening Government Schemes...', 'info');
}

function navigateToMarket() {
    console.log('Navigating to Market Prices page...');
    showNotification('Opening Market Prices...', 'warning');
}

function navigateToChatbot() {
    console.log('Navigating to AI Assistant...');
    showNotification('Opening AI Assistant...', 'error');
}

function navigateToSummary() {
    console.log('Navigating to Farm Summary...');
    showNotification('Opening Farm Summary...', 'info');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        console.log('Logging out...');
        showNotification('Logging out...', 'info');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 2rem;
        background: rgba(16, 185, 129, 0.9);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 9999;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        animation: slideIn 0.3s ease;
    `;

    if (type === 'error') notification.style.background = 'rgba(239, 68, 68, 0.9)';
    if (type === 'warning') notification.style.background = 'rgba(245, 158, 11, 0.9)';
    if (type === 'success') notification.style.background = 'rgba(16, 185, 129, 0.9)';

    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Initial calls
createParticles();
updateActivityData();
// Update data every 5 seconds
setInterval(updateActivityData, 5000);