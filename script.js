// MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

// CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// WELCOME MESSAGE

console.log("Welcome to Priyadarshini's Portfolio!");

/* =========================
   MY CERTIFICATES
========================= */

// Certificate details
const certificates = [
    {
        title: "Certificate 1",
        type: "PDF Certificate",
        file: "certificates/certificate1.pdf"
    },
    {
        title: "Certificate 2",
        type: "PDF Certificate",
        file: "certificates/certificate2.pdf"
    },
    {
        title: "Certificate 3",
        type: "PDF Certificate",
        file: "certificates/certificate3.pdf"
    },
    {
        title: "Certificate 4",
        type: "PDF Certificate",
        file: "certificates/certificate4.pdf"
    },
    {
        title: "Certificate 5",
        type: "Image Certificate",
        file: "certificates/certificate5.jpeg"
    }
];

function displayCertificates() {
    const container = document.getElementById("certificate-container");

    if (!container) {
        console.error("Certificate container not found");
        return;
    }

    container.innerHTML = "";

    certificates.forEach(function(certificate) {
        const card = document.createElement("div");
        card.className = "certificate-card";

        const preview = document.createElement("div");

        if (certificate.file.endsWith(".pdf")) {
            preview.textContent = "📄 PDF Certificate";
            preview.className = "certificate-icon";
        } else {
            const img = document.createElement("img");
            img.src = certificate.file;
            img.alt = certificate.title;
            img.className = "certificate-image";
            preview.appendChild(img);
        }

        const title = document.createElement("h3");
        title.textContent = certificate.title;

        const type = document.createElement("p");
        type.textContent = certificate.type;

        const button = document.createElement("button");
        button.textContent = "View Certificate";

        button.addEventListener("click", function() {
            window.open(certificate.file, "_blank");
        });

        card.appendChild(preview);
        card.appendChild(title);
        card.appendChild(type);
        card.appendChild(button);

        container.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", displayCertificates);
function updateDateTime() {
    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    const day = now.toLocaleDateString("en-IN", {
        weekday: "long"
    });

    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    document.getElementById("current-date").textContent =
        "Date: " + date;

    document.getElementById("current-day").textContent =
        "Day: " + day;

    document.getElementById("current-time").textContent =
        "Time: " + time;
}

updateDateTime();
setInterval(updateDateTime, 1000);
