// Set up alarm to check prayer times every minute
chrome.alarms.create('checkPrayer', { periodInMinutes: 1 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === 'checkPrayer') {
    // You can add notification logic here later
    console.log('Checking prayer time...');
    }
});