function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const milliseconds = String(now.getMilliseconds()).padStart(3, '0');

    const timeString = `${hours}:${minutes}:${seconds}.${milliseconds}`;

    document.getElementById('clock').innerText = timeString;

    requestAnimationFrame(updateClock);
}

function recordTime() {
    const clockText = document.getElementById('clock').innerText;
    const timestampsContainer = document.getElementById('timestamps');

    const newTimestamp = document.createElement('div');
    newTimestamp.classList.add('timestamp-item');
    newTimestamp.innerText = clockText;

    // Prepend to show newest first (matches flex-direction: column-reverse visual, but let's just append and let CSS handle order or prepend to DOM)
    // Actually flex-direction: column-reverse displays the last child at the top. 
    // So if we want newest at top visually, we should appendChild.
    timestampsContainer.appendChild(newTimestamp);

    // Limit to last 10 records to keep it clean
    if (timestampsContainer.children.length > 10) {
        timestampsContainer.removeChild(timestampsContainer.firstChild);
    }
}

document.body.addEventListener('click', recordTime);

// Start the clock
requestAnimationFrame(updateClock);
