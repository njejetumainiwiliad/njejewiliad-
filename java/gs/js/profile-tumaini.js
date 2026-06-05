// =========================================================================
// 1. SKILLS SECTION: Click to toggle visibility of tools
// =========================================================================

// Click handler to expand or hide the technical skill details sub-lists

document.querySelectorAll('.skill-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
        var details = this.querySelector('.skill-details');
        if (details) {
            details.classList.toggle('hidden');
        }
    });
});


// =========================================================================
// 2. EDUCATION TABLE: Sort rows chronologically by the Year column
// =========================================================================

var sortAscending = true;

// Sorts the education table rows based on the starting year extracted from the cell string
document.getElementById('sort-btn').addEventListener('click', function() {
    var table = document.getElementById('education-table');
    var tbody = table.querySelector('tbody');
    var rows = Array.from(tbody.querySelectorAll('tr'));
    var btn = this;

    rows.sort(function(rowA, rowB) {
        // Extract the first 4 digits of the year text (e.g., "2011" from "2011-2018")
        var yearA = parseInt(rowA.cells[2].textContent.substring(0, 4)) || 0;
        var yearB = parseInt(rowB.cells[2].textContent.substring(0, 4)) || 0;

        return sortAscending ? (yearA - yearB) : (yearB - yearA);
    });

    // Re-append sorted rows to the table body elements
    rows.forEach(function(row) {
        tbody.appendChild(row);
    });

    // Toggle sorting direction state and update button label
    if (sortAscending) {
        btn.textContent = "Sort by Year (Descending)";
        sortAscending = false;
    } else {
        btn.textContent = "Sort by Year (Ascending)";
        sortAscending = true;
    }
});


// =========================================================================
// 3. HOBBIES SECTION: Read More / Read Less Toggle
// =========================================================================

// Expands or collapses long hobby description paragraphs by toggling CSS layout classes
document.getElementById('hobby-toggle-btn').addEventListener('click', function() {
    var desc = document.getElementById('hobby-desc');
    
    if (desc.classList.contains('collapsed')) {
        desc.classList.remove('collapsed');
        this.textContent = 'Read Less';
    } else {
        desc.classList.add('collapsed');
        this.textContent = 'Read More';
    }
});


// =========================================================================
// 4. IMAGE SECTION: Simple Lightbox Overlay
// =========================================================================

// Dynamically builds and opens a full screen centered lightbox image overlay when a photo is clicked
document.querySelectorAll('.lightbox-target').forEach(function(img) {
    img.addEventListener('click', function() {
        // Create the background overlay element
        var overlay = document.createElement('div');
        overlay.id = 'lightbox-overlay';
        
        // Apply inline styles for the lightbox layout structure
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.zIndex = '1000';
        
        // Create the image element cloned from source
        var enlargedImg = document.createElement('img');
        enlargedImg.src = img.src;
        enlargedImg.style.maxWidth = '80%';
        enlargedImg.style.maxHeight = '80%';
        enlargedImg.style.border = '3px solid white';
        
        // Create a stylized close button
        var closeBtn = document.createElement('span');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '20px';
        closeBtn.style.right = '30px';
        closeBtn.style.fontSize = '40px';
        closeBtn.style.color = 'white';
        closeBtn.style.cursor = 'pointer';
        
        // Assemble overlay components
        overlay.appendChild(enlargedImg);
        overlay.appendChild(closeBtn);
        document.body.appendChild(overlay);
        
        // Remove the overlay if user clicks close button or outside the image
        overlay.addEventListener('click', function(e) {
            if (e.target !== enlargedImg) {
                document.body.removeChild(overlay);
            }
        });
    });
});


// =========================================================================
// 5. NAVIGATION: Scroll-To-Top Button
// =========================================================================

var scrollTopBtn = document.getElementById('scroll-top-btn');

// Monitors document scroll depth to toggle the visibility of the scroll-to-top component
window.addEventListener('scroll', function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

// Resets document viewport tracking positions smoothly back to the absolute top of the page
scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// =========================================================================
// 6. DARK/LIGHT MODE TOGGLE
// =========================================================================

// Toggles the custom dark theme styling class on the global body wrapper element
document.getElementById('theme-toggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
});


;