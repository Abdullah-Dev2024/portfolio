/*=========================================
        MEMORY PAGE SCRIPT
=========================================*/

// =========================
// LIVE TIMER
// =========================

const deathDate = new Date("January 17, 2025 21:30:00");

function updateTimer() {

    const now = new Date();

    const diff = now - deathDate;

    if (diff < 0) return;

    const totalSeconds = Math.floor(diff / 1000);

    const years = Math.floor(totalSeconds / (365.25 * 24 * 60 * 60));

    const months = Math.floor(
        (totalSeconds % (365.25 * 24 * 60 * 60)) /
        (30.44 * 24 * 60 * 60)
    );

    const days = Math.floor(
        (totalSeconds % (30.44 * 24 * 60 * 60)) /
        (24 * 60 * 60)
    );

    const hours = Math.floor(
        (totalSeconds % (24 * 60 * 60)) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateTimer();

setInterval(updateTimer,1000);


// =========================
// SCROLL ANIMATION
// =========================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll(

".story-card,.dua-card,.quran-card,.visitor-card,.item,.timer-grid div"

).forEach(el=>{

    el.classList.add("fade");

    observer.observe(el);

});


// =========================
// IMAGE LIGHTBOX
// =========================

const images = document.querySelectorAll(".gallery img");

const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = "<img>";

document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector("img");

images.forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.classList.add("active");

        lightboxImg.src = img.src;

    });

});

lightbox.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});


// =========================
// SMOOTH NAVIGATION
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(

this.getAttribute("href")

).scrollIntoView({

behavior:"smooth"

});

});

});