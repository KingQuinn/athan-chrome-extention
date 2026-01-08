const prayerNames = {
    Fajr: 'Fajr',
    Sunrise: 'Sunrise',
    Dhuhr: 'Dhuhr',
    Asr: 'Asr',
    Maghrib: 'Maghrib',
    Isha: 'Isha'
};

async function getPrayerTimes() {
    const content = document.getElementById('content');

    try {
    // Get user's actual location
    const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
        });
    });
    
    const { latitude, longitude } = position.coords;
    
    // Fetch prayer times from Aladhan API
    const response = await fetch(
        `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=2`
    );
    const data = await response.json();
    const timings = data.data.timings;
    
    // Get current time
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    // Display prayer times
    let html = '';
    let nextPrayer = null;
    
    for (const [prayer, time] of Object.entries(timings)) {
        if (prayerNames[prayer]) {
        const [hours, minutes] = time.split(':');
        const prayerMinutes = parseInt(hours) * 60 + parseInt(minutes);
        
        const isNext = !nextPrayer && prayerMinutes > currentTime;
        if (isNext) nextPrayer = prayer;
        
        html += `
            <div class="prayer-time ${isNext ? 'next' : ''}">
            <span>${prayerNames[prayer]}</span>
            <span>${time}</span>
            </div>
        `;
        }
    }
    
    content.innerHTML = html;
    
    // Show location info from API
    const city = data.data.meta.timezone || 'Your Location';
    document.getElementById('location').textContent = `📍 ${city}`;
    
    } catch (error) {
    content.innerHTML = `
        <div class="loading">
        📍 Please allow location access to see your prayer times.
        <br><br>
        <small>Click the extension icon and allow location when prompted.</small>
        </div>
    `;
    console.error('Error:', error);
    }
}

getPrayerTimes();