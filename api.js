const API_CONFIG = {
    weather: {
        key: '721d99d091727d2db326e0c0e4954f47',
        baseUrl: 'https://api.openweathermap.org/data/2.5/weather?units=metric&q='
    },
    quote: {
        baseUrl: 'https://api.quotable.io'
    },
    crypto: {
        baseUrl: 'https://api.coingecko.com/api/v3'
    },
    joke: {
        baseUrl: 'https://v2.jokeapi.dev/joke'
    },
    fact: {
        baseUrl: 'https://uselessfacts.jsph.pl/api/v2'
    },
    activity: {
        baseUrl: 'https://www.boredapi.com/api'
    }
};

// Global Variables
let autoRefreshInterval = null;
let isAutoRefreshing = false;

// DOM Elements
const elements = {
    viewDashboardBtn: document.getElementById('viewDashboardBtn'),
    weatherContent: document.getElementById('weatherContent'),
    weatherLocationInput: document.getElementById('weatherLocationInput'),
    weatherSearchBtn: document.getElementById('weatherSearchBtn'),
    quoteContent: document.getElementById('quoteContent'),
    cryptoContent: document.getElementById('cryptoContent'),
    jokeContent: document.getElementById('jokeContent'),
    factContent: document.getElementById('factContent'),
    activityContent: document.getElementById('activityContent'),
    refreshWeather: document.getElementById('refreshWeather'),
    refreshQuote: document.getElementById('refreshQuote'),
    refreshCrypto: document.getElementById('refreshCrypto'),
    refreshJoke: document.getElementById('refreshJoke'),
    refreshFact: document.getElementById('refreshFact'),
    refreshActivity: document.getElementById('refreshActivity'),
    autoRefreshBtn: document.getElementById('autoRefreshBtn'),
    refreshAllBtn: document.getElementById('refreshAllBtn')
};

// Utility Functions
function showLoading(element) {
    element.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <span>Loading...</span>
        </div>
    `;
}

function showError(element, message) {
    element.innerHTML = `
        <div style="text-align: center; color: #ff6b6b;">
            <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 1rem;"></i>
            <p>${message}</p>
        </div>
    `;
}

function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

// Weather API Functions
async function fetchWeather(city = 'London') {
    try {
        const demoResponse = {
            name: city,
            main: {
                temp: Math.floor(Math.random() * 30) + 5,
                feels_like: Math.floor(Math.random() * 30) + 5,
                humidity: Math.floor(Math.random() * 100),
                pressure: Math.floor(Math.random() * 50) + 1000
            },
            weather: [{
                main: 'Clear',
                description: 'clear sky',
                icon: '01d'
            }],
            wind: { speed: Math.floor(Math.random() * 10) + 1 },
            visibility: Math.floor(Math.random() * 10000) + 5000
        };

        displayWeather(demoResponse);
    } catch (error) {
        showError(elements.weatherContent, 'Unable to fetch weather data. Please try again.');
    }
}

function displayWeather(data) {
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);

    elements.weatherContent.innerHTML = `
        <div class="weather-search">
            <input type="text" id="weatherLocationInput" placeholder="Enter city name..." value="${data.name}" />
            <button id="weatherSearchBtn" class="btn btn-primary">Search</button>
        </div>
        <div class="weather-display">
            <div class="weather-location">${data.name}</div>
            <div class="weather-temp">${temp}°C</div>
            <div class="weather-description">${data.weather[0].description}</div>
            <div class="weather-details">
                <div class="weather-detail"><div class="weather-detail-label">Feels like</div><div class="weather-detail-value">${feelsLike}°C</div></div>
                <div class="weather-detail"><div class="weather-detail-label">Humidity</div><div class="weather-detail-value">${data.main.humidity}%</div></div>
                <div class="weather-detail"><div class="weather-detail-label">Pressure</div><div class="weather-detail-value">${data.main.pressure} hPa</div></div>
                <div class="weather-detail"><div class="weather-detail-label">Wind</div><div class="weather-detail-value">${data.wind.speed} m/s</div></div>
            </div>
        </div>
    `;
    bindWeatherSearch();
}

function bindWeatherSearch() {
    const weatherLocationInput = document.getElementById('weatherLocationInput');
    const weatherSearchBtn = document.getElementById('weatherSearchBtn');

    if (weatherSearchBtn) {
        weatherSearchBtn.addEventListener('click', () => {
            const city = weatherLocationInput.value.trim();
            if (city) {
                showLoading(elements.weatherContent);
                fetchWeather(city);
            }
        });
    }

    if (weatherLocationInput) {
        weatherLocationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = weatherLocationInput.value.trim();
                if (city) {
                    showLoading(elements.weatherContent);
                    fetchWeather(city);
                }
            }
        });
    }
}

// Quote API
async function fetchQuote() {
    try {
        const response = await fetch(`${API_CONFIG.quote.baseUrl}/random`);
        const data = await response.json();
        displayQuote(data);
    } catch {
        const fallbackQuotes = [
            { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { content: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
            { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
            { content: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" }
        ];
        displayQuote(fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]);
    }
}
function displayQuote(data) {
    elements.quoteContent.innerHTML = `
        <div class="quote-display">
            <div class="quote-text">"${data.content}"</div>
            <div class="quote-author">— ${data.author}</div>
        </div>
    `;
}

// Crypto API
async function fetchCrypto() {
    try {
        const response = await fetch(`${API_CONFIG.crypto.baseUrl}/simple/price?ids=bitcoin,ethereum,cardano,polkadot&vs_currencies=usd&include_24hr_change=true`);
        const data = await response.json();
        displayCrypto(data);
    } catch {
        displayCrypto({
            bitcoin: { usd: 45000, usd_24h_change: 2 },
            ethereum: { usd: 3000, usd_24h_change: -1.5 }
        });
    }
}
function displayCrypto(data) {
    const cryptoNames = { bitcoin: 'Bitcoin (BTC)', ethereum: 'Ethereum (ETH)', cardano: 'Cardano (ADA)', polkadot: 'Polkadot (DOT)' };
    let cryptoHTML = '<div class="crypto-list">';
    for (const [key, value] of Object.entries(data)) {
        const change = value.usd_24h_change || 0;
        const changeClass = change >= 0 ? 'positive' : 'negative';
        const changeSymbol = change >= 0 ? '+' : '';
        cryptoHTML += `
            <div class="crypto-item">
                <div class="crypto-name">${cryptoNames[key]}</div>
                <div>
                    <div class="crypto-price">$${value.usd.toLocaleString()}</div>
                    <div class="crypto-change ${changeClass}">${changeSymbol}${change.toFixed(2)}%</div>
                </div>
            </div>
        `;
    }
    cryptoHTML += '</div>';
    elements.cryptoContent.innerHTML = cryptoHTML;
}

// Joke API
async function fetchJoke() {
    try {
        const response = await fetch(`${API_CONFIG.joke.baseUrl}/Programming?blacklistFlags=nsfw,religious,political,racist,sexist,explicit`);
        const data = await response.json();
        displayJoke(data);
    } catch {
        displayJoke({ type: 'single', joke: 'Why do programmers prefer dark mode? Because light attracts bugs!' });
    }
}
function displayJoke(data) {
    let jokeHTML = '<div class="joke-display">';
    if (data.type === 'single') {
        jokeHTML += `<div class="joke-single">${data.joke}</div>`;
    } else {
        jokeHTML += `<div class="joke-setup">${data.setup}</div><div class="joke-delivery">${data.delivery}</div>`;
    }
    jokeHTML += '</div>';
    elements.jokeContent.innerHTML = jokeHTML;
}

// Fact API
async function fetchFact() {
    try {
        const response = await fetch(`${API_CONFIG.fact.baseUrl}/facts/random`);
        const data = await response.json();
        displayFact(data);
    } catch {
        displayFact({ text: 'Bananas are berries, but strawberries are not.' });
    }
}
function displayFact(data) {
    elements.factContent.innerHTML = `<div class="fact-display"><div class="fact-text">${data.text}</div></div>`;
}

// Activity API
async function fetchActivity() {
    try {
        const response = await fetch(`${API_CONFIG.activity.baseUrl}/activity`);
        const data = await response.json();
        displayActivity(data);
    } catch {
        displayActivity({ activity: 'Read a book', type: 'education', participants: 1, price: 0.1, accessibility: 0.2 });
    }
}
function displayActivity(data) {
    elements.activityContent.innerHTML = `
        <div class="activity-display">
            <div class="activity-name">${data.activity}</div>
            <div class="activity-details">
                <div><span>Type:</span> ${data.type}</div>
                <div><span>Participants:</span> ${data.participants}</div>
                <div><span>Price:</span> ${getPriceLevel(data.price)}</div>
                <div><span>Accessibility:</span> ${getAccessibilityLevel(data.accessibility)}</div>
            </div>
        </div>
    `;
}
function getPriceLevel(price) {
    if (price === 0) return 'Free';
    if (price < 0.3) return 'Low Cost';
    if (price < 0.6) return 'Medium Cost';
    return 'High Cost';
}
function getAccessibilityLevel(accessibility) {
    if (accessibility < 0.2) return 'Very Easy';
    if (accessibility < 0.4) return 'Easy';
    if (accessibility < 0.6) return 'Moderate';
    if (accessibility < 0.8) return 'Challenging';
    return 'Very Challenging';
}

// Auto Refresh
function toggleAutoRefresh() { isAutoRefreshing ? stopAutoRefresh() : startAutoRefresh(); }
function startAutoRefresh() {
    isAutoRefreshing = true;
    elements.autoRefreshBtn.innerHTML = '<i class="fas fa-pause"></i> Stop Auto Refresh';
    autoRefreshInterval = setInterval(refreshAllData, 30000);
}
function stopAutoRefresh() {
    isAutoRefreshing = false;
    elements.autoRefreshBtn.innerHTML = '<i class="fas fa-play"></i> Auto Refresh';
    clearInterval(autoRefreshInterval);
}
function refreshAllData() {
    showLoading(elements.weatherContent);
    showLoading(elements.quoteContent);
    showLoading(elements.cryptoContent);
    showLoading(elements.jokeContent);
    showLoading(elements.factContent);
    showLoading(elements.activityContent);
    setTimeout(() => fetchWeather(), 100);
    setTimeout(() => fetchQuote(), 200);
    setTimeout(() => fetchCrypto(), 300);
    setTimeout(() => fetchJoke(), 400);
    setTimeout(() => fetchFact(), 500);
    setTimeout(() => fetchActivity(), 600);
}

// Event Listeners
function initializeEventListeners() {
    elements.viewDashboardBtn.addEventListener('click', () => smoothScroll('#dashboard'));
    elements.refreshWeather.addEventListener('click', () => { showLoading(elements.weatherContent); fetchWeather(); });
    elements.refreshQuote.addEventListener('click', () => { showLoading(elements.quoteContent); fetchQuote(); });
    elements.refreshCrypto.addEventListener('click', () => { showLoading(elements.cryptoContent); fetchCrypto(); });
    elements.refreshJoke.addEventListener('click', () => { showLoading(elements.jokeContent); fetchJoke(); });
    elements.refreshFact.addEventListener('click', () => { showLoading(elements.factContent); fetchFact(); });
    elements.refreshActivity.addEventListener('click', () => { showLoading(elements.activityContent); fetchActivity(); });
    elements.autoRefreshBtn.addEventListener('click', toggleAutoRefresh);
    elements.refreshAllBtn.addEventListener('click', refreshAllData);
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => { e.preventDefault(); smoothScroll(link.getAttribute('href')); });
    });
    bindWeatherSearch();
}

// Init
function init() {
    console.log('DataDash API Dashboard initialized!');
    initializeEventListeners();
    refreshAllData();
}
document.addEventListener('DOMContentLoaded', init);

// Scroll effects
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    header.style.background = window.scrollY > 100 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.1)';
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'r') { e.preventDefault(); refreshAllData(); }
    if (e.ctrlKey && e.key === 'a') { e.preventDefault(); toggleAutoRefresh(); }
});

// Debug export
window.DataDash = { refreshAll: refreshAllData, toggleAutoRefresh, fetchWeather, fetchQuote, fetchCrypto, fetchJoke, fetchFact, fetchActivity };
