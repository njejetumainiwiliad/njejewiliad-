// Skills Toggle
let skills = document.querySelectorAll(".skill");

skills.forEach(skill => {
    skill.addEventListener("click", () => {
        let details = skill.nextElementSibling;

        if(details.style.display === "none"){
            details.style.display = "block";
        } else {
            details.style.display = "none";
        }
    });
});

// Sort Table
let ascending = truef;

document.getElementById("sortBtn").onclick = function(){

    let table = document.getElementById("eduTable");
    let rows = Array.from(table.rows).slice(1);

    rows.sort((a,b)=>{
        let yearA = a.cells[2].innerText.substring(0,4);
        let yearB = b.cells[2].innerText.substring(0,4);

        return ascending ? yearA-yearB : yearB-yearA;
    });

    rows.forEach(row => table.appendChild(row));

    ascending = !ascending;
};

// Read More
document.getElementById("readBtn").onclick = function(){

  const details = document.querySelector("section .details");

    if(this.innerHTML === "Read More"){
        image.style.maxHeight = "none";
        this.innerHTML = "Read Less";
    }else{
        text.style.maxHeight = "40px";
        this.innerHTML = "Read More";
    }
};

// Lightbox
let images = document.querySelectorAll(".gallery");

images.forEach(img=>{
    img.onclick = function(){
        document.getElementById("lightbox").style.display = "block";
        document.getElementById("lightboxImg").src = this.src;
    };
});

document.getElementById("closeBtn").onclick = function(){
    document.getElementById("lightbox").style.display = "none";
};

// Scroll To Top
window.onscroll = function(){
    if(window.scrollY > 0){
        document.getElementById("topBtn").style.display = "block";
    }else{
        document.getElementById("topBtn").style.display = "none";
    }
};

document.getElementById("topBtn").onclick = function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
};

// Dark Mode
document.getElementById("themeBtn").onclick = function(){
    document.body.classList.toggle("dark-mode");
};

