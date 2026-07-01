/*=========================================
            PORTFOLIO SCRIPT
=========================================*/

"use strict";

/*=========================================
            SELECT ELEMENTS
=========================================*/

const header = document.querySelector(".header");

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");

const navItems = document.querySelectorAll(".nav-links a");

const themeBtn = document.getElementById("themeBtn");

const backToTop = document.getElementById("backToTop");

/*=========================================
            MOBILE MENU
=========================================*/

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

});

/*=========================================
        CLOSE MENU AFTER CLICK
=========================================*/

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.querySelector("i").classList.remove("fa-xmark");

        menuBtn.querySelector("i").classList.add("fa-bars");

    });

});

/*=========================================
            STICKY HEADER
=========================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/*=========================================
            BACK TO TOP
=========================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*=========================================
            TYPED JS
=========================================*/

new Typed("#typing",{

    strings:[

        "Frontend Developer",

        "Python Learner",

        "AI Enthusiast",

        "Problem Solver",

        "Future AI Engineer"

    ],

    typeSpeed:70,

    backSpeed:40,

    backDelay:1800,

    loop:true

});
/*=========================================
            DARK MODE
=========================================*/

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

});

/*=========================================
        ACTIVE NAVIGATION
=========================================*/

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        const height = section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < top + height) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================================
        SCROLL REVEAL
=========================================*/

const revealItems = document.querySelectorAll(

`
.section-heading,
.hero-content,
.hero-image,
.about-left,
.about-right,
.journey-card,
.stat-box,
.skill-card,
.timeline-item,
.project-card,
.certificate-card,
.contact-form,
.contact-info
`

);

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

},

{

    threshold:0.15

}

);

revealItems.forEach(item=>{

    observer.observe(item);

});

/*=========================================
        PROGRESS BAR ANIMATION
=========================================*/

const progressBars = document.querySelectorAll(".progress-bar");

const progressObserver = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const bar = entry.target;

            const width = bar.style.width || window.getComputedStyle(bar).width;

            const target = bar.className.match(/html|css|js|python|ai|git/);

            let value = "0%";

            switch(target[0]){

                case "html":
                    value="90%";
                    break;

                case "css":
                    value="85%";
                    break;

                case "js":
                    value="70%";
                    break;

                case "python":
                    value="75%";
                    break;

                case "ai":
                    value="60%";
                    break;

                case "git":
                    value="65%";
                    break;
            }

            bar.style.width="0";

            setTimeout(()=>{

                bar.style.transition="1.5s";

                bar.style.width=value;

            },200);

        }

    });

},

{

    threshold:.5

}

);

progressBars.forEach(bar=>{

    progressObserver.observe(bar);

});

/*=========================================
        CURRENT YEAR
=========================================*/

const year = document.querySelector(".copyright");

if(year){

    year.innerHTML = `© ${new Date().getFullYear()} Abdullah. All Rights Reserved.`;

}

/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.log(

"%cWelcome to Abdullah Portfolio 🚀",

"color:#7C3AED;font-size:18px;font-weight:bold;"

);

console.log(

"Designed with HTML, CSS & JavaScript 💜"

);
/*=========================================
            EMAILJS
=========================================*/

emailjs.init({
    publicKey: "z8TEHmu-JcoC8zS_r",
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(

        "service_686wfb8",

        "template_c7nwksm",

        this

    )

    .then(() => {

        alert("✅ Message Sent Successfully!");

        contactForm.reset();

    })

    .catch((error) => {

        alert("❌ Message Failed!");

        console.log(error);

    });

});