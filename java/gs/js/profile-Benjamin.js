
// Function to toggle the dark-theme CSS class on the body element when the theme button is clicked.
var themeToggleBtn = document.getElementById('theme-toggle');

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function() {
        // Toggle the class on the body
        document.body.classList.toggle('dark-theme');
        
        // Update the button text so the user knows what will happen next
        if (document.body.classList.contains('dark-theme')) {
            themeToggleBtn.textContent = "Switch to Light Mode";
        } else {
            themeToggleBtn.textContent = "Switch to Dark Mode";
        }
    });
}



// Function to toggle the visibility of inner skill sub-lists when a parent skill is clicked.
document.querySelectorAll('.skill-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
        // Prevent click events on inner list items from bubbling up
        if (e.target !== this) return; 
        
        var details = this.querySelector('.skill-details');
        if (details) {
            if (details.style.display === 'none' || details.style.display === '') {
                details.style.display = 'block';
            } else {
                details.style.display = 'none';
            }
        }
    });
});



// Function to sort the education table rows dynamically based on completion year.
var ascending = true;
var sortBtn = document.getElementById('sort-btn');

if (sortBtn) {
    sortBtn.addEventListener('click', function() {
        var table = document.getElementById('education-table');
        var tbody = table.querySelector('tbody') || table;
        // Convert rows HTMLCollection to a true Array (skipping the header row)
        var rows = Array.from(tbody.querySelectorAll('tr')).slice(1);
        
        rows.sort(function(rowA, rowB) {
            // Get text from the second column (Year of Completion index 1)
            var yearA = parseInt(rowA.cells[1].textContent.trim());
            var yearB = parseInt(rowB.cells[1].textContent.trim());
            
            // Handle current year strings like "2028 (Expected)" extracting just digits
            if (isNaN(yearA)) yearA = parseInt(rowA.cells[1].textContent.match(/\d+/)[0]);
            if (isNaN(yearB)) yearB = parseInt(rowB.cells[1].textContent.match(/\d+/)[0]);
            
            return ascending ? yearA - yearB : yearB - yearA;
        });
        
        // Re-append sorted rows to the table layout
        rows.forEach(function(row) {
            tbody.appendChild(row);
        });
        
        // Toggle sort order state and button text label
        ascending = !ascending;
        sortBtn.textContent = ascending ? "Sort by Year (Ascending)" : "Sort by Year (Descending)";
    });
}



// Function to create a centered image overlay when any profile or activity image is clicked.
document.querySelectorAll('img').forEach(function(img) {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function() {
        // Create the background overlay element
        var overlay = document.createElement('div');
        overlay.id = 'lightbox-overlay';
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.zIndex = '1000';
        
        // Create the cloned image inside overlay
        var imgClone = document.createElement('img');
        imgClone.src = this.src;
        imgClone.style.maxWidth = '80%';
        imgClone.style.maxHeight = '80%';
        imgClone.style.borderRadius = '5px';
        
        // Create a close element hook
        var closeBtn = document.createElement('span');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '20px';
        closeBtn.style.right = '30px';
        closeBtn.style.color = '#fff';
        closeBtn.style.fontSize = '40px';
        closeBtn.style.cursor = 'pointer';
        
        // Append elements together and inject to document body
        overlay.appendChild(imgClone);
        overlay.appendChild(closeBtn);
        document.body.appendChild(overlay);
        
        // Remove lightbox when clicking close button or background overlay
        overlay.addEventListener('click', function() {
            document.body.removeChild(overlay);
        });
    });
});



// Function to display a floating scroll-to-top button after scrolling 200px down and handle back-to-top actions.
var topBtn = document.createElement('button');
topBtn.textContent = '↑ Top';
topBtn.style.position = 'fixed';
topBtn.style.bottom = '30px';
topBtn.style.right = '30px';
topBtn.style.display = 'none';
topBtn.style.zIndex = '99';
topBtn.style.padding = '10px 15px';
topBtn.style.backgroundColor = '#1a73e8';
topBtn.style.color = 'white';
topBtn.style.border = 'none';
topBtn.style.borderRadius = '5px';
topBtn.style.cursor = 'pointer';
document.body.appendChild(topBtn);

window.addEventListener('scroll', function() {
    if (window.scrollY > 200) {
        topBtn.style.display = 'block';
    } else {
        topBtn.style.display = 'none';
    }
});

topBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// Function to expand or collapse long hobby text descriptions and update the button text layout.
var hobbyBtn = document.getElementById('hobby-toggle-btn');
var hobbyText = document.getElementById('hobby-text');

if (hobbyBtn && hobbyText) {
    hobbyBtn.addEventListener('click', function() {
        if (hobbyText.style.display === '-webkit-box') {
            // Remove the line clamp restriction to show full text
            hobbyText.style.display = 'block';
            hobbyBtn.textContent = 'Read Less';
        } else {
            // Re-apply line clamping to hide text beyond 2 lines
            hobbyText.style.display = '-webkit-box';
            hobbyBtn.textContent = 'Read More';
        }
    });
}