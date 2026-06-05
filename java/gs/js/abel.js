document.addEventListener("DOMContentLoaded", function() {
    const educationTable = document.querySelector("table");
    const skillsList = document.querySelector("ol[type='A']");
    const images = document.querySelectorAll(".image-row img");
    const buttonPanel = document.querySelector(".control-panel");
 const status = document.createElement("p");
    status.className = "status";
    buttonPanel.insertAdjacentElement("afterend", status);
    status.textContent = `Welcome, Abel! Today is ${new Date().toLocaleDateString()}. Click the buttons above to interact with this page.`;
    const toggleButton = document.getElementById("toggle-education");
    const highlightButton = document.getElementById("highlight-skills");
 toggleButton.addEventListener("click", () => {
        educationTable.classList.toggle("hidden"); const hidden = educationTable.classList.contains("hidden");
        toggleButton.textContent = "Education section is hidden." ; "Education section is visible.";
    });
highlightButton.addEventListener("click", () => {
        skillsList.classList.toggle("highlight");
        const active = skillsList.classList.contains("highlight");
        highlightButton.textContent = active ? "Highlight skills" : "Skills are highlighted.";
        images.forEach((img) => {
        img.addEventListener("click", () => {
            img.classList.toggle("selected");
            status.textContent = `Image ${img.alt || "selected"} is now ${img.classList.contains("selected") ? "selected" : "normal"}.`;
        });
    });
})
}) 