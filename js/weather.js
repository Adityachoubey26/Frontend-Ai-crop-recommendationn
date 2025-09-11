// Initialize particles (same as home page)
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = Math.random() * 4 + 2 + 'px';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Weather data simulation
const weatherConditions = [
    {
        condition: 'severe',
        alert: {
            class: 'alert-red',
            message: '⚠️ Heavy rainfall alert! Stay indoors and protect crops from flooding.'
        },
        today: { icon: '⛈️', temp: '22°C', desc: 'Heavy Rain & Thunder' },
        humidity: '95%',
        windSpeed: '35',
        rainfall: '45mm',
        uvIndex: '2'
    },
    {
        condition: 'hot',
        alert: {
            class: 'alert-red',
            message: '🔥 Extreme heat warning! Increase irrigation and provide shade for crops.'
        },
        today: { icon: '🌡️', temp: '42°C', desc: 'Very Hot & Sunny' },
        humidity: '30%',
        windSpeed: '8',
        rainfall: '0mm',
        uvIndex: '10'
    },
    {
        condition: 'moderate',
        alert: {
            class: 'alert-blue',
            message: '🌤️ Moderate weather conditions. Normal farming activities can continue.'
        },
        today: { icon: '⛅', temp: '25°C', desc: 'Partly Cloudy' },
        humidity: '70%',
        windSpeed: '15',
        rainfall: '2mm',
        uvIndex: '5'
    },
    {
        condition: 'perfect',
        alert: {
            class: 'alert-green',
            message: '🌟 Perfect weather for farming! Good temperature and clear skies ahead.'
        },
        today: { icon: '☀️', temp: '28°C', desc: 'Clear and Sunny' },
        humidity: '65%',
        windSpeed: '12',
        rainfall: '0mm',
        uvIndex: '6'
    }
];

// Simulate different weather conditions
function updateWeather() {
    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    
    // Update alert
    const alertElement = document.getElementById('weatherAlert');
    alertElement.className = `weather-alert ${randomWeather.alert.class}`;
    alertElement.textContent = randomWeather.alert.message;
    
    // Update today's weather
    document.getElementById('todayIcon').textContent = randomWeather.today.icon;
    document.getElementById('todayTemp').textContent = randomWeather.today.temp;
    document.getElementById('todayDesc').textContent = randomWeather.today.desc;
    
    // Update details
    document.getElementById('humidity').textContent = randomWeather.humidity;
    document.getElementById('windSpeed').textContent = randomWeather.windSpeed;
    document.getElementById('rainfall').textContent = randomWeather.rainfall;
    document.getElementById('uvIndex').textContent = randomWeather.uvIndex;
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    updateWeather();
    
    // Change weather every 10 seconds for demo
    setInterval(updateWeather, 10000);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});