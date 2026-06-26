// ==========================
// Smooth Scroll
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ==========================
// Active Navbar Links
// ==========================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop
            &&
            pageYOffset <
            sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (

            link.getAttribute("href")
            ===
            "#" + current

        ) {

            link.classList.add("active");

        }

    });

});


// ==========================
// Scroll To Top Button
// ==========================
const topBtn =
document.getElementById("topBtn");


window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    }

    else {

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ==========================
// Reveal Elements on Scroll
// ==========================
const reveals =
document.querySelectorAll(".reveal");


window.addEventListener("scroll", () => {

    reveals.forEach(item => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        item.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            item.classList.add("show");

        }

    });

});


// ==========================
// Typing Effect
// ==========================

      const roles = [
        "Full-Stack Developer",
        "Front-End Developer",
        "Back-End Developer",
        "Web Developer",
      ];
      let i = 0,
        j = 0;

      function type() {
        let el = document.getElementById("typing");

        if (j < roles[i].length) {
          el.innerHTML += roles[i][j];
          j++;
          setTimeout(type, 100);
        } else {
          setTimeout(erase, 1000);
        }
      }

      function erase() {
        let el = document.getElementById("typing");

        if (j > 0) {
          el.innerHTML = roles[i].substring(0, j - 1);
          j--;
          setTimeout(erase, 50);
        } else {
          i = (i + 1) % roles.length;
          setTimeout(type, 300);
        }
      }

      type();
