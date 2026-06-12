


/* =====================================
   LOADER
===================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.display = "none";
    }, 1500);

});


/* =====================================
   TYPING EFFECT
===================================== */

const typingText = document.getElementById("typing-text");

const roles = [

    "Java Full Stack Developer",
    "Spring Boot Developer",
    "Frontend Developer",
    "Problem Solver",
    "Tech Enthusiast"

];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex++;

            if (roleIndex === roles.length) {
                roleIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();


/* =====================================
   THEME SWITCHER
===================================== */

const themeBtn =
    document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.innerHTML = "☀️";

    } else {

        themeBtn.innerHTML = "🌙";
    }

});


/* =====================================
   SCROLL PROGRESS BAR
===================================== */

window.addEventListener("scroll", () => {

    let scrollTop =
        document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar")
        .style.width = progress + "%";

});





/* =====================================
   SCROLL TO TOP BUTTON
===================================== */

const scrollBtn =
    document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";
    }

});







scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =====================================
   ANIMATED COUNTERS
===================================== */

const counters =
    document.querySelectorAll(".counter");

const counterObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target =
                    +counter.getAttribute("data-target");

                let count = 0;

                const increment =
                    target / 100;

                const updateCounter = () => {

                    if (count < target) {

                        count += increment;

                        counter.innerText =
                            Math.ceil(count);

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.innerText = target;
                    }
                };

                updateCounter();

                counterObserver.unobserve(counter);
            }
        });

    });

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* =====================================
   PROJECT FILTER
===================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter =
            button.dataset.filter;

        projectCards.forEach(card => {

            if (
                filter === "all" ||
                card.classList.contains(filter)
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";
            }

        });

    });

});


/* =====================================
   CONTACT FORM VALIDATION
===================================== */

const form =
    document.getElementById("contactForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();

    if (
        name === "" ||
        email === "" ||
        message === ""
    ) {

        alert("Please fill all fields");

        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Enter valid email");

        return;
    }

    alert("Message Sent Successfully!");

    form.reset();

});


/* =====================================
   SKILL ANIMATION ON SCROLL
===================================== */
const skillBoxes =
document.querySelectorAll(".skill-box");

const skillObserver =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform =
            "translateY(0)";
        }

    });

});

skillBoxes.forEach(box => {

    box.style.opacity = "0";

    box.style.transform =
    "translateY(40px)";

    box.style.transition =
    "all 0.8s ease";

    skillObserver.observe(box);

});

/* =====================================
   SECTION REVEAL ANIMATION
===================================== */

const sections =
    document.querySelectorAll("section");

const sectionObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
            }

        });

    });

sections.forEach(section => {
    sectionObserver.observe(section);
});

document.addEventListener(
    "scroll",
    () => {

        sections.forEach(section => {

            const rect =
                section.getBoundingClientRect();

            if (rect.top < window.innerHeight - 100) {

                section.style.opacity = "1";

                section.style.transform =
                    "translateY(0)";
            }

        });

    }
);


/* =====================================
   FLOATING PARTICLES
===================================== */

const particles =
    document.getElementById("particles");

for (let i = 0; i < 60; i++) {

    const particle =
        document.createElement("span");

    particle.style.position = "absolute";

    particle.style.width =
        Math.random() * 6 + 2 + "px";

    particle.style.height =
        particle.style.width;

    particle.style.background =
        "rgba(0,229,255,0.7)";

    particle.style.borderRadius = "50%";

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.top =
        Math.random() * 100 + "%";

    particle.style.animation =
        `floatParticle ${Math.random() * 10 + 10}s linear infinite`;

    particles.appendChild(particle);

}

const style =
    document.createElement("style");

style.innerHTML = `

@keyframes floatParticle{

    0%{
        transform:translateY(0px);
        opacity:0.3;
    }

    50%{
        opacity:1;
    }

    100%{
        transform:translateY(-120vh);
        opacity:0;
    }

}

`;

document.head.appendChild(style);


/* =====================================
   NAVBAR ACTIVE LINK
===================================== */

const navLinks =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    document.querySelectorAll("section")
        .forEach(section => {

            const sectionTop =
                section.offsetTop;

            if (
                pageYOffset >= sectionTop - 200
            ) {

                current =
                    section.getAttribute("id");
            }

        });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            .includes(current)
        ) {

            link.classList.add("active");
        }

    });

});


/* =====================================
   SMOOTH HOVER EFFECT
===================================== */

document.querySelectorAll(
    ".project-card, .skill-card"
).forEach(card => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transform =
                "translateY(-10px) scale(1.03)";

        });

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0) scale(1)";
        });

});


console.log(
    "🚀 Gundra Dharani Portfolio Loaded Successfully!"
);