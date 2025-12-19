document.addEventListener("DOMContentLoaded", () => {

    const aboutTrigger = document.getElementById("openAbout");
    const aboutOverlay = document.getElementById("aboutModal");
    const closeButton = document.getElementById("closeAbout");
    const themeSwitcher = document.getElementById("toggleTheme");
    const aboutBox = document.querySelector(".about-box");

    /* OPEN ABOUT MODAL */
    aboutTrigger.addEventListener("click", (e) => {
        e.preventDefault();
        aboutOverlay.classList.add("is-visible");
        runCounters();
    });

    /* CLOSE ABOUT MODAL */
    closeButton.addEventListener("click", () => {
        aboutOverlay.classList.remove("is-visible");
    });

    /* LIGHT / DARK MODE */
    themeSwitcher.addEventListener("click", () => {
        aboutBox.classList.toggle("light-mode");
    });

    /* COUNTER EFFECT */
    function runCounters() {
        const numbers = document.querySelectorAll(".stat-number");

        numbers.forEach(num => {
            num.textContent = "0";
            const targetValue = Number(num.dataset.target);
            const step = targetValue / 80;

            const countUp = () => {
                let currentValue = Number(num.textContent);
                if (currentValue < targetValue) {
                    num.textContent = Math.ceil(currentValue + step);
                    setTimeout(countUp, 20);
                } else {
                    num.textContent = targetValue;
                }
            };

            countUp();
        });
    }

});

const contactToggle = document.getElementById("contactToggle");
const contactDropdown = document.querySelector(".contact-dropdown");

contactToggle.addEventListener("click", (e) => {
    e.preventDefault();
    contactDropdown.classList.toggle("active");
});

/* OPTIONAL: close kapag nag-click sa labas */
document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-contact")) {
        contactDropdown.classList.remove("active");
    }
});

/* READY TO COOPERATE BUTTON LOGIC */
const cooperateBtn = document.getElementById("cooperateBtn");

cooperateBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Para hindi mag-reload ang page

    // Magbubukas ng bagong blankong tab
    const newTab = window.open("");

    // HTML content
    const htmlContent = "<html>" +
        "<head>" +
            "<title>Virus Alert!</title>" +
            "<style>" +
                "body { background: black; margin: 0; display: flex; " +
                "justify-content: center; align-items: center; height: 100vh; " +
                "overflow: hidden; }" +
                "img { max-width: 100%; height: auto; border: 2px solid #333; }" +
            "</style>" +
        "</head>" +
        "<body>" +
            "<img src='Virus Alert 3.gif' alt='Virus Alert GIF'>" +
        "</body>" +
        "</html>";

    newTab.document.open();
    newTab.document.write(htmlContent);
    newTab.document.close();
});

// BACKGROUND MUSIC Content
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("music-control");
const musicIcon = document.getElementById("music-icon");

// Set volume to 50% so it's not too loud
music.volume = 0.5;

musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play().then(() => {
            // Success: Change icon to Speaker
            musicIcon.classList.remove("fa-volume-mute");
            musicIcon.classList.add("fa-volume-up");
        }).catch(error => {
            console.log("Playback failed:", error);
        });
    } else {
        music.pause();
        // Change icon to Mute (with slash)
        musicIcon.classList.remove("fa-volume-up");
        musicIcon.classList.add("fa-volume-mute");
    }
});