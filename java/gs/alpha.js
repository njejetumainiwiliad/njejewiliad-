// IS 181 - JavaScript Group Assignment
// Author: Alpha Sanga

// Listen for the button click event after the page has loaded
const convertButton = document.getElementById("convertBtn");
if (convertButton) {
    convertButton.addEventListener("click", calculateCurrency);
}

// Function to convert US Dollars to Tanzanian Shillings (Example rate: 1 USD = 2600 TZS)
function calculateCurrency() {
    // Get the value entered by the user
    const usdValue = document.getElementById("usdAmount").value;
    const resultElement = document.getElementById("resultDisplay");
    const exchangeRate = 2600;

    // Check whether the user entered a valid number
    if (usdValue === "" || usdValue <= 0) {
        resultElement.innerText = "Please enter a valid amount!";
        resultElement.style.color = "red";
        return;
    }

    // Multiply the dollar amount by the current exchange rate
    const tzsResult = usdValue * exchangeRate;

    // Display the result on the HTML page
    resultElement.innerText = `$${usdValue} USD is equal to TZS ${tzsResult.toLocaleString()}/=`;
    resultElement.style.color = "#2b6cb0";
}
// IS 181 - JavaScript Group Assignment
// Author: Alpha Sanga

// Get the theme toggle button from the HTML
const toggleButton = document.getElementById("themeToggleBtn");

// Listen for the user clicking that button
if (toggleButton) {
    toggleButton.addEventListener("click", togglePageTheme);
}

// Add a live timer at the top of the page
function updatePageTimer() {
    const timerElement = document.getElementById("pageTimer");
    if (!timerElement) {
        return;
    }
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    timerElement.textContent = formattedTime;
}
updatePageTimer();
setInterval(updatePageTimer, 1000);

// Make skill and hobby items clickable to show hidden information
const clickableItems = document.querySelectorAll("button.clickable-item");
clickableItems.forEach(button => {
    button.addEventListener("click", () => {
        const infoBox = button.nextElementSibling;
        if (!infoBox || !infoBox.classList.contains("item-info")) {
            return;
        }

        const isVisible = infoBox.classList.toggle("visible");
        button.setAttribute("aria-expanded", isVisible.toString());
    });
});

// Function that changes the page background and text colors
function togglePageTheme() {
    const currentBackground = document.body.style.backgroundColor;

    // Check whether the page is currently in normal mode or dark mode
    if (currentBackground === "rgb(51, 51, 51)" || currentBackground === "rgba(51, 51, 51, 1)" || document.body.classList.contains("dark-active")) {
        // Restore the original appearance (Light Mode)
        document.body.style.background = "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)";
        document.body.style.color = "#333333";
        toggleButton.innerText = "Dark Mode";
        toggleButton.style.backgroundColor = "#1a365d";
        document.body.classList.remove("dark-active");
    } else {
        // Set the dark appearance (Dark Mode)
        document.body.style.background = "#222222";
        document.body.style.color = "#ffffff";
        toggleButton.innerText = "Light Mode";
        toggleButton.style.backgroundColor = "#4a5568";
        document.body.classList.add("dark-active");
    }
}