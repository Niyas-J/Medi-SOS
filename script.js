// ============================================
// 📱 TELEGRAM BOT CONFIGURATION (REPLACE WITH YOURS)
// ============================================
const TELEGRAM_BOT_TOKEN = '8432789085:AAF601JC5PV3WzKJMrLSaM7AbaPfdPykjoI';  // ✅ CONFIGURED!
const TELEGRAM_CHAT_ID = '1952656831';      // ✅ CONFIGURED!

// ============================================
// 🎯 DOM ELEMENTS
// ============================================
const sosButton = document.getElementById('sosButton');
const userName = document.getElementById('userName');
const healthInfo = document.getElementById('healthInfo');
const successMessage = document.getElementById('successMessage');
const loadingIndicator = document.getElementById('loadingIndicator');
const locationDisplay = document.getElementById('locationDisplay');
const locationCoords = document.getElementById('locationCoords');
const mapsLink = document.getElementById('mapsLink');
const mapContainer = document.getElementById('mapContainer');
const mapFrame = document.getElementById('mapFrame');
const alertLog = document.getElementById('alertLog');
const alertLogContent = document.getElementById('alertLogContent');
const sirenSound = document.getElementById('sirenSound');

// ============================================
// 🚨 SOS BUTTON CLICK HANDLER
// ============================================
sosButton.addEventListener('click', async () => {
    // Validate name
    if (!userName.value.trim()) {
        alert('⚠️ Please enter your name before sending SOS!');
        userName.focus();
        return;
    }

    // Disable button to prevent double-click
    sosButton.disabled = true;
    sosButton.classList.add('opacity-50', 'cursor-not-allowed');

    // Show loading
    loadingIndicator.classList.remove('hidden');

    try {
        // Get user location
        const location = await getUserLocation();
        
        // Prepare alert data
        const alertData = {
            name: userName.value.trim(),
            healthInfo: healthInfo.value.trim() || 'Not provided',
            latitude: location.latitude,
            longitude: location.longitude,
            timestamp: new Date().toISOString(),
            formattedTime: new Date().toLocaleString(),
            mapsLink: `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
        };

        // Send to Telegram
        await sendTelegramAlert(alertData);

        // Save to Firebase (if configured)
        await saveToFirebase(alertData);

        // Show success UI
        showSuccessFeedback(alertData);

        // Display location and map
        displayLocation(alertData);

        // Add to alert log
        addToAlertLog(alertData);

    } catch (error) {
        console.error('Error:', error);
        alert(`❌ Error: ${error.message}`);
        loadingIndicator.classList.add('hidden');
        sosButton.disabled = false;
        sosButton.classList.remove('opacity-50', 'cursor-not-allowed');
    }
});

// ============================================
// 📍 GET USER LOCATION
// ============================================
function getUserLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by your browser'));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy
                });
            },
            (error) => {
                let errorMessage = 'Unable to get your location';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location permission denied. Please enable location access.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information unavailable.';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Location request timed out.';
                        break;
                }
                reject(new Error(errorMessage));
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });
}

// ============================================
// 📱 SEND TELEGRAM ALERT
// ============================================
async function sendTelegramAlert(data) {
    const message = `
🚨 *EMERGENCY ALERT!*
🆘 *Need Immediate Help!*

👤 *Name:* ${data.name}
💊 *Health Info:* ${data.healthInfo}

📍 *Location:*
Latitude: ${data.latitude}
Longitude: ${data.longitude}

🗺️ *Maps Link:*
${data.mapsLink}

⏰ *Time:* ${data.formattedTime}

_This is an automated emergency alert from MediSOS._
    `.trim();

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const response = await fetch(telegramUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'Markdown'
        })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(`Telegram API Error: ${error.description || 'Failed to send message'}`);
    }

    console.log('✅ Telegram alert sent successfully');
    return await response.json();
}

// ============================================
// 🔥 SAVE TO FIREBASE
// ============================================
async function saveToFirebase(data) {
    try {
        if (window.firebaseDatabase && window.firebaseRef && window.firebasePush && window.firebaseSet) {
            const alertsRef = window.firebaseRef(window.firebaseDatabase, 'emergencyAlerts');
            const newAlertRef = window.firebasePush(alertsRef);
            
            await window.firebaseSet(newAlertRef, {
                ...data,
                timestamp: Date.now()
            });
            
            console.log('✅ Alert saved to Firebase');
        } else {
            console.log('⚠️ Firebase not configured - skipping database save');
        }
    } catch (error) {
        console.error('Firebase error:', error);
        // Don't throw - continue even if Firebase fails
    }
}

// ============================================
// ✨ SHOW SUCCESS FEEDBACK
// ============================================
function showSuccessFeedback(data) {
    // Hide loading
    loadingIndicator.classList.add('hidden');

    // Show success message
    successMessage.classList.remove('hidden');

    // Flash background red
    document.body.classList.add('emergency-flash');
    document.body.style.backgroundColor = 'rgba(220, 38, 38, 0.2)';
    
    setTimeout(() => {
        document.body.classList.remove('emergency-flash');
        document.body.style.backgroundColor = '';
    }, 5000);

    // Play siren sound
    try {
        sirenSound.play().catch(err => {
            console.log('Audio play failed:', err);
        });
    } catch (error) {
        console.log('Could not play sound:', error);
    }

    // Re-enable button after 10 seconds
    setTimeout(() => {
        sosButton.disabled = false;
        sosButton.classList.remove('opacity-50', 'cursor-not-allowed');
    }, 10000);
}

// ============================================
// 📍 DISPLAY LOCATION
// ============================================
function displayLocation(data) {
    // Show location coordinates
    locationCoords.textContent = `Lat: ${data.latitude.toFixed(6)}, Long: ${data.longitude.toFixed(6)}`;
    mapsLink.href = data.mapsLink;
    locationDisplay.classList.remove('hidden');

    // Show map
    mapFrame.src = `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${data.latitude},${data.longitude}&zoom=15`;
    // Note: For production, get a Google Maps Embed API key from: https://console.cloud.google.com/
    // Or use this alternative (no API key needed but less features):
    mapFrame.src = `https://www.google.com/maps?q=${data.latitude},${data.longitude}&output=embed`;
    mapContainer.classList.remove('hidden');
}

// ============================================
// 📝 ADD TO ALERT LOG
// ============================================
function addToAlertLog(data) {
    alertLog.classList.remove('hidden');
    
    const logEntry = document.createElement('div');
    logEntry.className = 'bg-gray-800 rounded-lg p-3 border border-gray-700';
    logEntry.innerHTML = `
        <div class="flex items-start justify-between">
            <div>
                <p class="font-semibold text-white">${data.name}</p>
                <p class="text-xs text-gray-400">${data.formattedTime}</p>
            </div>
            <a href="${data.mapsLink}" target="_blank" class="text-blue-400 hover:text-blue-300">
                <i class="fas fa-map-marked-alt"></i>
            </a>
        </div>
    `;
    
    alertLogContent.prepend(logEntry);

    // Keep only last 5 alerts
    while (alertLogContent.children.length > 5) {
        alertLogContent.removeChild(alertLogContent.lastChild);
    }
}

// ============================================
// 🎨 INITIALIZE APP
// ============================================
console.log('🚨 MediSOS - Smart Emergency Alert System');
console.log('⚠️ Remember to configure:');
console.log('1. TELEGRAM_BOT_TOKEN (line 5)');
console.log('2. TELEGRAM_CHAT_ID (line 6)');
console.log('3. Firebase config in index.html (lines 233-240)');
console.log('4. Google Maps API key (optional, line 325)');

// Check configuration
if (TELEGRAM_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE' || TELEGRAM_CHAT_ID === 'YOUR_CHAT_ID_HERE') {
    console.warn('⚠️ WARNING: Telegram credentials not configured! Please update script.js');
}

