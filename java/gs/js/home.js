// home.js - Collaborative features for index.html

document.addEventListener('DOMContentLoaded', function() {
    initDigitalClock();
    initTypewriterEffect();
});

// Function to handle the running real-time digital clock
function initDigitalClock() {
    const clockElement = document.getElementById('digital-clock');
    if (!clockElement) return;

    // Update the clock every 1 second (1000 milliseconds)
    setInterval(function() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();

        // Pad single digits with a leading zero
        hours = hours < 10 ? '0' + hours : hours;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;

        // Display the formatted time string
        clockElement.textContent = `Current Time: ${hours}:${minutes}:${seconds}`;
    }, 1000);
}

// Function to handle the character-limited typewriter animation effect
function initTypewriterEffect() {
    const welcomeElement = document.getElementById('typewriter-welcome');
    if (!welcomeElement) return;

    const message = "Welcome to our website! We are 6 students working together as a team.";
    let index = 0;
    const typingSpeed = 50; // Speed in milliseconds per letter

    function type() {
        if (index < message.length) {
            welcomeElement.textContent += message.charAt(index);
            index++;
            setTimeout(type, typingSpeed);
        }
    }
    
    // Start the typewriter loop
    type();
}