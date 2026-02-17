
/* ============================================
   Intelligent Traffic Management System
   script.js - Advanced JavaScript Functionality
   ============================================ */

// ============================================
// Global Variables
// ============================================
let map = null;
let markers = [];
let accidentsChart = null;
let trendChart = null;

// ============================================
// Login Functionality with Role Support
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;
            
            // Validate inputs
            if (!username || !password || !role) {
                alert('Please fill in all fields');
                return;
            }
            
            // Show loading spinner
            showLoading();
            
            // Simulate login delay
            setTimeout(function() {
                // Store login info in localStorage
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                localStorage.setItem('role', role);
                
                // Hide loading
                hideLoading();
                
                // Show success and redirect
                alert('Login Successful! Welcome to Traffic Management System\nRole: ' + role.charAt(0).toUpperCase() + role.slice(1));
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }
});

// ============================================
// Loading Overlay Functions
// ============================================

function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('active');
    }
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// ============================================
// Logout Functionality
// ============================================

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    window.location.href = 'login.html';
}

// ============================================
// Authentication Check
// ============================================

function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Run auth check on protected pages
document.addEventListener('DOMContentLoaded', function() {
    const protectedPages = ['dashboard.html', 'prediction.html', 'traffic.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage)) {
        if (!checkAuth()) return;
        updateUserInfo();
        initPageSpecific();
    }
});

// ============================================
// Update User Info in Navbar
// ============================================

function updateUserInfo() {
    const username = localStorage.getItem('username') || 'Admin';
    const role = localStorage.getItem('role') || 'admin';
    
    // Update all user info elements
    const usernameElements = document.querySelectorAll('#displayUsername, #welcomeName');
    const roleElements = document.querySelectorAll('#displayRole');
    
    usernameElements.forEach(function(el) {
        if (el) el.textContent = username;
    });
    
    roleElements.forEach(function(el) {
        if (el) el.textContent = role.charAt(0).toUpperCase() + role.slice(1);
    });
    
    // Update date and time
    updateDateTime();
}

// ============================================
// Date and Time Display
// ============================================

function updateDateTime() {
    const dateEl = document.getElementById('currentDate');
    const timeEl = document.getElementById('currentTime');
    
    if (dateEl || timeEl) {
        setInterval(function() {
            const now = new Date();
            if (dateEl) {
                dateEl.textContent = now.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                });
            }
            if (timeEl) {
                timeEl.textContent = now.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit',
                    second: '2-digit'
                });
            }
        }, 1000);
    }
}

// ============================================
// Page-Specific Initialization
// ============================================

function initPageSpecific() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'dashboard.html') {
        initDashboard();
    } else if (currentPage === 'traffic.html') {
        initTrafficMap();
    }
}

// ============================================
// Dashboard Functions
// ============================================

function initDashboard() {
    // Initialize charts
    initCharts();
    
    // Animate counters
    animateCounters();
}

function animateCounters() {
    const counters = [
        { id: 'totalAccidents', target: 247 },
        { id: 'highRiskAreas', target: 12 },
        { id: 'predictionsToday', target: 89 }
    ];
    
    counters.forEach(function(counter) {
        const element = document.getElementById(counter.id);
        if (element) {
            animateValue(element, counter.target);
        }
    });
}

function animateValue(element, target) {
    const current = parseInt(element.textContent) || 0;
    const duration = 1500;
    const steps = 30;
    const increment = (target - current) / steps;
    let step = 0;
    
    const timer = setInterval(function() {
        step++;
        const value = Math.round(current + increment * step);
        element.textContent = value;
        
        if (step >= steps) {
            clearInterval(timer);
            element.textContent = target;
        }
    }, duration / steps);
}

// ============================================
// Chart.js Initialization
// ============================================

function initCharts() {
    initAccidentsByAreaChart();
    initAccidentTrendChart();
}

// Bar Chart - Accidents by Area (Gujarat Cities)
function initAccidentsByAreaChart() {
    const ctx = document.getElementById('accidentsByAreaChart');
    if (!ctx) return;
    
    const data = {
        labels: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar', 'Bhavnagar', 'Jamnagar'],
        datasets: [{
            label: 'Accidents',
            data: [85, 78, 52, 45, 25, 48, 22],
            backgroundColor: [
                'rgba(244, 67, 54, 0.8)',
                'rgba(255, 152, 0, 0.8)',
                'rgba(255, 152, 0, 0.8)',
                'rgba(255, 152, 0, 0.8)',
                'rgba(76, 175, 80, 0.8)',
                'rgba(255, 152, 0, 0.8)',
                'rgba(76, 175, 80, 0.8)'
            ],
            borderColor: [
                'rgb(244, 67, 54)',
                'rgb(255, 152, 0)',
                'rgb(255, 152, 0)',
                'rgb(255, 152, 0)',
                'rgb(76, 175, 80)',
                'rgb(255, 152, 0)',
                'rgb(76, 175, 80)'
            ],
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false
        }]
    };
    
    const config = {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#666'
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#666'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    };
    
    accidentsChart = new Chart(ctx, config);
}

// Line Chart - Accident Trend
function initAccidentTrendChart() {
    const ctx = document.getElementById('accidentTrendChart');
    if (!ctx) return;
    
    const data = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Accidents',
            data: [12, 19, 8, 15, 22, 10, 6],
            borderColor: 'rgb(26, 35, 126)',
            backgroundColor: 'rgba(26, 35, 126, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: 'rgb(26, 35, 126)',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
        }]
    };
    
    const config = {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#666'
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#666'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    };
    
    trendChart = new Chart(ctx, config);
}

// Refresh Charts
function refreshCharts() {
    // Randomize data
    if (accidentsChart) {
        accidentsChart.data.datasets[0].data = accidentsChart.data.datasets[0].data.map(function() {
            return Math.floor(Math.random() * 40) + 10;
        });
        accidentsChart.update();
    }
    
    if (trendChart) {
        trendChart.data.datasets[0].data = trendChart.data.datasets[0].data.map(function() {
            return Math.floor(Math.random() * 25) + 5;
        });
        trendChart.update();
    }
    
    alert('Charts refreshed!');
}

// ============================================
// Dashboard Refresh
// ============================================

function refreshDashboard() {
    // Randomize stats
    const accidents = Math.floor(Math.random() * 50) + 220;
    const riskAreas = Math.floor(Math.random() * 8) + 8;
    const predictions = Math.floor(Math.random() * 40) + 60;
    
    // Animate values
    animateValue(document.getElementById('totalAccidents'), accidents);
    animateValue(document.getElementById('highRiskAreas'), riskAreas);
    animateValue(document.getElementById('predictionsToday'), predictions);
    
    // Update traffic status
    const statuses = ['Normal', 'Moderate', 'Heavy', 'Light'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    document.getElementById('trafficStatus').textContent = randomStatus;
    
    // Refresh charts
    refreshCharts();
    
    alert('Dashboard data refreshed!');
}

// System Status
function showSystemStatus() {
    alert('System Status:\n\n✅ All Systems Operational\n✅ AI Prediction Engine: Active\n✅ Traffic Monitoring: Live\n✅ Database: Connected\n✅ Last Update: Just now');
}

// ============================================
// Prediction System
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const predictionForm = document.getElementById('predictionForm');
    
    if (predictionForm) {
        // Set default time to current time
        const timeInput = document.getElementById('time');
        if (timeInput) {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            timeInput.value = hours + ':' + minutes;
        }
        
        predictionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const location = document.getElementById('location').value;
            const time = document.getElementById('time').value;
            const trafficLevel = document.getElementById('trafficLevel').value;
            const weather = document.getElementById('weather').value;
            
            // Show loading overlay
            showLoading();
            
            // Simulate AI processing delay (2 seconds)
            setTimeout(function() {
                // Get prediction result
                const result = predictAccidentRisk(location, time, trafficLevel, weather);
                
                // Hide loading
                hideLoading();
                
                // Display result
                displayPredictionResult(result);
            }, 2000);
        });
    }
});

// Advanced Prediction Algorithm
function predictAccidentRisk(location, time, trafficLevel, weather) {
    let riskScore = 0;
    
    // Traffic level scoring (0-40 points)
    if (trafficLevel === 'high') {
        riskScore += 40;
    } else if (trafficLevel === 'medium') {
        riskScore += 20;
    } else {
        riskScore += 5;
    }
    
    // Weather scoring (0-35 points)
    if (weather === 'stormy' || weather === 'foggy') {
        riskScore += 35;
    } else if (weather === 'rainy') {
        riskScore += 28;
    } else if (weather === 'cloudy') {
        riskScore += 12;
    } else {
        riskScore += 0; // Clear weather - no penalty
    }
    
    // Time-based scoring (0-25 points)
    const hour = parseInt(time.split(':')[0]);
    if (hour >= 22 || hour <= 5) {
        // Night time - high risk
        riskScore += 25;
    } else if ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19)) {
        // Rush hours
        riskScore += 20;
    } else if (hour >= 10 && hour <= 16) {
        // Day time - low risk
        riskScore += 5;
    } else {
        riskScore += 10;
    }
    
    // Special conditions
    if (trafficLevel === 'high' && (hour >= 22 || hour <= 5)) {
        riskScore += 15; // High traffic at night - very dangerous
    }
    if ((weather === 'rainy' || weather === 'stormy') && (hour >= 22 || hour <= 5)) {
        riskScore += 10; // Bad weather at night
    }
    
    // Calculate percentage (capped at 95%)
    let riskPercentage = Math.min(riskScore, 95);
    
    // Determine risk level
    let level, title, icon, description;
    
    if (riskPercentage >= 70) {
        level = 'high';
        title = 'HIGH RISK - Caution Advised';
        icon = 'exclamation-triangle';
        description = 'Based on current conditions (high traffic, ' + weather + ' weather, ' + formatTime(hour) + '), there is a ' + riskPercentage + '% probability of accidents at this location. We strongly recommend avoiding this area or taking extra precautions.';
    } else if (riskPercentage >= 40) {
        level = 'medium';
        title = 'MODERATE RISK - Stay Alert';
        icon = 'exclamation-circle';
        description = 'The conditions indicate a ' + riskPercentage + '% risk of accidents. Please drive carefully, maintain safe distance from other vehicles, and follow all traffic rules.';
    } else {
        level = 'low';
        title = 'LOW RISK - Safe to Travel';
        icon = 'check-circle';
        description = 'Current conditions suggest a ' + riskPercentage + '% risk of accidents. While generally safe, always follow traffic rules and stay alert while driving.';
    }
    
    return {
        level: level,
        percentage: riskPercentage,
        title: title,
        description: description,
        icon: icon
    };
}

// Format hour to AM/PM
function formatTime(hour) {
    const h = hour % 12 || 12;
    const ampm = hour < 12 ? 'AM' : 'PM';
    return h + ':00 ' + ampm;
}

// Display Prediction Result
function displayPredictionResult(result) {
    const resultDiv = document.getElementById('predictionResult');
    const percentageEl = document.getElementById('riskPercentage');
    const titleEl = document.getElementById('resultTitle');
    const descEl = document.getElementById('resultDescription');
    const iconEl = resultDiv.querySelector('.icon');
    
    // Remove all risk classes
    resultDiv.classList.remove('high-risk', 'medium-risk', 'low-risk');
    
    // Add appropriate class
    resultDiv.classList.add(result.level + '-risk');
    resultDiv.classList.add('show');
    
    // Update content
    percentageEl.textContent = result.percentage + '%';
    titleEl.textContent = result.title;
    descEl.textContent = result.description;
    iconEl.className = 'fas fa-' + result.icon + ' icon';
    
    // Scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ============================================
// Traffic Monitoring with Leaflet Map
// ============================================

// Extended traffic data with coordinates - Gujarat Cities
const trafficData = [
    { area: 'Ahmedabad', trafficLevel: 'High', riskLevel: 'Critical', riskPercentage: 85, lat: 23.0225, lng: 72.5714, lastUpdated: '2 mins ago' },
    { area: 'Surat', trafficLevel: 'High', riskLevel: 'High', riskPercentage: 78, lat: 21.1702, lng: 72.8311, lastUpdated: '1 min ago' },
    { area: 'Vadodara', trafficLevel: 'Medium', riskLevel: 'Medium', riskPercentage: 52, lat: 22.3072, lng: 73.1812, lastUpdated: '3 mins ago' },
    { area: 'Rajkot', trafficLevel: 'Medium', riskLevel: 'Medium', riskPercentage: 45, lat: 22.3039, lng: 70.8022, lastUpdated: '2 mins ago' },
    { area: 'Gandhinagar', trafficLevel: 'Low', riskLevel: 'Low', riskPercentage: 25, lat: 23.2156, lng: 72.6369, lastUpdated: '5 mins ago' },
    { area: 'Bhavnagar', trafficLevel: 'Medium', riskLevel: 'Medium', riskPercentage: 48, lat: 21.7645, lng: 72.1519, lastUpdated: '4 mins ago' },
    { area: 'Jamnagar', trafficLevel: 'Low', riskLevel: 'Low', riskPercentage: 22, lat: 22.4707, lng: 70.0577, lastUpdated: '6 mins ago' },
    { area: 'Junagadh', trafficLevel: 'Low', riskLevel: 'Low', riskPercentage: 18, lat: 21.5222, lng: 70.4579, lastUpdated: '7 mins ago' }
];

// Initialize Map
function initTrafficMap() {
    // Wait for DOM to be ready
    setTimeout(function() {
        const mapContainer = document.getElementById('trafficMap');
        if (!mapContainer || map) return;
        
        // Initialize Leaflet map (centered on Gujarat, India)
        // Latitude: 22.2587, Longitude: 71.1924, Zoom: 7
        map = L.map('trafficMap').setView([22.2587, 71.1924], 7);
        
        // Add tile layer (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        // Add markers
        addMarkers();
        
        // Populate table
        populateTrafficTable();
        updateTrafficCounts();
    }, 500);
}

// Add Markers to Map
function addMarkers() {
    // Clear existing markers
    markers.forEach(function(marker) {
        map.removeLayer(marker);
    });
    markers = [];
    
    // Add new markers
    trafficData.forEach(function(item) {
        // Create custom icon based on risk level
        const icon = createMarkerIcon(item.riskLevel);
        
        // Create marker
        const marker = L.marker([item.lat, item.lng], { icon: icon })
            .addTo(map)
            .bindPopup(createPopupContent(item));
        
        markers.push(marker);
    });
}

// Create Custom Marker Icon
function createMarkerIcon(riskLevel) {
    let color, iconClass;
    
    switch(riskLevel) {
        case 'Critical':
            color = '#e91e63';
            iconClass = 'fa-exclamation';
            break;
        case 'High':
            color = '#f44336';
            iconClass = 'fa-exclamation-triangle';
            break;
        case 'Medium':
            color = '#ff9800';
            iconClass = 'fa-exclamation-circle';
            break;
        default:
            color = '#4caf50';
            iconClass = 'fa-check';
    }
    
    return L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${color}; width: 35px; height: 35px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; justify-content: center; align-items: center;">
            <i class="fas ${iconClass}" style="color: white; font-size: 14px;"></i>
        </div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17]
    });
}

// Create Popup Content
function createPopupContent(item) {
    let riskColor;
    switch(item.riskLevel) {
        case 'Critical': riskColor = '#e91e63'; break;
        case 'High': riskColor = '#f44336'; break;
        case 'Medium': riskColor = '#ff9800'; break;
        default: riskColor = '#4caf50';
    }
    
    return `
        <div style="min-width: 220px; padding: 5px;">
            <h6 style="margin: 0 0 12px 0; color: #1a237e; font-weight: bold; font-size: 16px;">
                <i class="fas fa-map-marker-alt me-1"></i> ${item.area}
            </h6>
            <p style="margin: 6px 0; font-size: 13px;">
                <i class="fas fa-car me-2" style="color: #666;"></i>
                <strong>Traffic:</strong> ${item.trafficLevel}
            </p>
            <p style="margin: 6px 0; font-size: 13px;">
                <i class="fas fa-exclamation-triangle me-2" style="color: #666;"></i>
                <strong>Risk:</strong> <span style="color: ${riskColor}; font-weight: bold;">${item.riskLevel}</span>
            </p>
            <p style="margin: 6px 0; font-size: 13px;">
                <i class="fas fa-percentage me-2" style="color: #666;"></i>
                <strong>Risk %:</strong> <span style="color: ${riskColor}; font-weight: bold;">${item.riskPercentage}%</span>
            </p>
            <p style="margin: 10px 0 0 0; font-size: 11px; color: #888; border-top: 1px solid #eee; padding-top: 8px;">
                <i class="fas fa-clock me-1"></i> Updated: ${item.lastUpdated}
            </p>
        </div>
    `;
}

// Populate Traffic Table
function populateTrafficTable() {
    const tableBody = document.getElementById('trafficTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    trafficData.forEach(function(item, index) {
        const row = document.createElement('tr');
        
        const trafficBadge = getTrafficBadge(item.trafficLevel);
        const riskBadge = getRiskBadge(item.riskLevel);
        
        row.innerHTML = `
            <td><strong>${item.area}</strong></td>
            <td>${trafficBadge}</td>
            <td>${riskBadge}</td>
            <td>${item.lastUpdated}</td>
            <td>
                <button class="btn-action btn-view" onclick="viewDetails(${index})" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-predict" onclick="predictForArea('${item.area}')" title="Predict Risk">
                    <i class="fas fa-chart-line"></i>
                </button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Update Traffic Counts
function updateTrafficCounts() {
    let low = 0, medium = 0, high = 0;
    
    trafficData.forEach(function(item) {
        if (item.trafficLevel === 'Low') low++;
        else if (item.trafficLevel === 'Medium') medium++;
        else high++;
    });
    
    const lowEl = document.getElementById('lowTrafficCount');
    const mediumEl = document.getElementById('mediumTrafficCount');
    const highEl = document.getElementById('highTrafficCount');
    
    if (lowEl) lowEl.textContent = low;
    if (mediumEl) mediumEl.textContent = medium;
    if (highEl) highEl.textContent = high;
}

// Get Traffic Badge HTML
function getTrafficBadge(level) {
    const badges = {
        'High': '<span class="badge badge-high">High</span>',
        'Medium': '<span class="badge badge-medium">Medium</span>',
        'Low': '<span class="badge badge-low">Low</span>'
    };
    return badges[level] || level;
}

// Get Risk Badge HTML
function getRiskBadge(level) {
    const badges = {
        'Critical': '<span class="badge badge-critical">Critical</span>',
        'High': '<span class="badge badge-high">High</span>',
        'Medium': '<span class="badge badge-medium">Medium</span>',
        'Low': '<span class="badge badge-low">Low</span>'
    };
    return badges[level] || level;
}

// View Details
function viewDetails(index) {
    const data = trafficData[index];
    alert('📍 ' + data.area + '\n\n🚗 Traffic Level: ' + data.trafficLevel + '\n⚠️ Risk Level: ' + data.riskLevel + '\n🕐 Last Updated: ' + data.lastUpdated + '\n📍 Coordinates: ' + data.lat.toFixed(4) + ', ' + data.lng.toFixed(4));
}

// Predict for Area
function predictForArea(areaName) {
    localStorage.setItem('selectedArea', areaName);
    window.location.href = 'prediction.html';
}

// Refresh Map
function refreshMap() {
    showLoading();
    
    setTimeout(function() {
        // Randomly update some data
        trafficData.forEach(function(item) {
            if (Math.random() > 0.6) {
                const levels = ['Low', 'Medium', 'High'];
                const risks = ['Low', 'Medium', 'High', 'Critical'];
                item.trafficLevel = levels[Math.floor(Math.random() * levels.length)];
                item.riskLevel = risks[Math.floor(Math.random() * risks.length)];
                item.lastUpdated = 'Just now';
            }
        });
        
        // Update markers and table
        addMarkers();
        populateTrafficTable();
        updateTrafficCounts();
        
        hideLoading();
        alert('Traffic map refreshed!');
    }, 1000);
}

// Refresh Table
function refreshTable() {
    refreshMap();
}

// ============================================
// Initialize on Page Load
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Check for selected area from traffic page
    const selectedArea = localStorage.getItem('selectedArea');
    if (selectedArea) {
        const locationInput = document.getElementById('location');
        if (locationInput) {
            locationInput.value = selectedArea;
        }
        localStorage.removeItem('selectedArea');
    }
});

