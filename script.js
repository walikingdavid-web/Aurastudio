// Sticky Navbar Shadow

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 20){

        header.style.boxShadow =
        "0 10px 25px rgba(0,0,0,.08)";

    }

    else{

        header.style.boxShadow = "none";

    }

});

// Scroll Reveal Animation

const reveals = document.querySelectorAll(
    ".section, .service-card, .stat-card, .why-card"
);

const revealOnScroll = () => {

    reveals.forEach(item => {

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            item.classList.add("active");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// Contact Form

const form = document.getElementById("contactForm");

// form.addEventListener("submit", function(e){

//     e.preventDefault();

//     alert("Thank you! We'll contact you soon.");

//     form.reset();

// });

// Top 

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// hamburger

const hamburger = document.getElementById("hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});
