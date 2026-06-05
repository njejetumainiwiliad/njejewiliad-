// Dark Mode Button to be preesed so as to change the body to a dark mode 

let darkButton = document.createElement("button");
darkButton.textContent = "Dark Mode";
document.body.insertBefore(darkButton, document.body.firstChild);

darkButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});


var skills = [
    "Self Expression Skills",
    "Singing",
    "Track Racing",
    "Creative Writing Skills"
];

function displaySkills() {
    var message = "My Skills:\n";

    for (var i = 0; i < skills.length; i++) {
        message += skills[i] + "\n";
    }

    alert(message);
}

var button = document.getElementById("skillButton");

button.addEventListener("click", displaySkills);

// Function to welcome visitor to the page
function welcomeUser() {
    var name = prompt("Enter your name:");

    if (name == "") {
        alert("Welcome Visitor!");
    } else {
        alert("Welcome " + name + " to Nuran's Portfolio!");
    }
}

// Function to count hobbies
function countHobbies() {
    var hobbies = [
        "Adventures",
        "Healthy Food",
        "Reading",
        "Karaoke",
        "Sports"
    ];

    alert("Number of hobbies: " + hobbies.length);
}

// Education information in an array
var levels = ["Primary", "O Level", "A Level"];

var schools = [
    "Tusiime Primary School",
    "Feza Girls' Secondary School",
    "Feza Girls' Secondary School"
];

var years = [
    "2012-2018",
    "2019-2022",
    "2023-2025"
];

// Function to display education information
function showEducation() {

    var choice = prompt(
        "Choose:\n1. Primary\n2. O Level\n3. A Level"
    );

    if (choice == 1) {
        alert(
            levels[0] + "\n" +
            schools[0] + "\n" +
            years[0]
        );
    }
    else if (choice == 2) {
        alert(
            levels[1] + "\n" +
            schools[1] + "\n" +
            years[1]
        );
    }
    else if (choice == 3) {
        alert(
            levels[2] + "\n" +
            schools[2] + "\n" +
            years[2]
        );
    }
    else {
        alert("Invalid choice");
    }
}

// Connect the education button to function
document.getElementById("educationButton")
.addEventListener("click", showEducation);


// Run these functions when page loads
welcomeUser();
countHobbies();