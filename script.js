const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    
    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });

    });

}



// LINK PROTOTYPE FIGMA
const prototypeUrl = "https://www.figma.com/proto/T3npeQC3AzBy1j43edLJMy/INOVARA?node-id=2-218&t=NoivPWiRGtLhqmR9-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A125";

const prototypeButton = document.getElementById("prototypeButton");
const prototypeNote = document.getElementById("prototypeNote");

if (prototypeButton) {

    if (prototypeUrl.trim() !== "") {

        prototypeButton.href = prototypeUrl;

        if (prototypeNote) {
            prototypeNote.textContent =
                "Klik tombol untuk mencoba prototype TepatDonasi.";
        }

    } else {

        prototypeButton.addEventListener("click", function (event) {

            event.preventDefault();

            alert("Link prototype Figma belum ditambahkan.");

        });

    }

}



// LINK GOOGLE FORM

const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSd3kKOHezJqdXL4ozEr7kSS0gL4We9PfcAOui9dgfXLYcl-2g/viewform";

const formButton = document.getElementById("formButton");
const formNote = document.getElementById("formNote");

if (formButton) {

    if (formUrl.trim() !== "") {

        formButton.href = formUrl;

        if (formNote) {
            formNote.textContent =
                "Terima kasih sudah membantu validasi TepatDonasi!";
        }

    } else {

        formButton.addEventListener("click", function (event) {

            event.preventDefault();

            alert("Link Google Form belum ditambahkan.");

        });

    }

}

//  footer

console.log("Landing Page TepatDonasi berhasil dimuat!");
