
// ==========================================
// 1. ENVELOPE OPENING
// ==========================================

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("open-invitation");
const openingScreen = document.getElementById("envelope-section");
const invitationContent = document.getElementById("invitation-content");

openButton.addEventListener("click", () => {

    if (openButton.disabled) return;

    openButton.disabled = true;
    openButton.textContent = "OPENING YOUR INVITATION...";

    // Open the envelope flap without zooming.
    envelope.classList.add("open");

    // Fade away the opening screen.
    setTimeout(() => {

        openingScreen.classList.add("is-closing");

        setTimeout(() => {

            openingScreen.style.display = "none";
            invitationContent.classList.remove("hidden");

            window.scrollTo(0, 0);

        }, 850);

    }, 1800);

});


// ==========================================
// 2. PHOTO GALLERY
// ==========================================

const photos = [
    "images/photo1.jpeg",
    "images/photo2.jpeg",
    "images/photo3.jpeg",
    "images/photo4.jpeg",
    "images/photo5.jpeg",
    "images/photo6.jpeg",
    "images/photo7.jpeg"
];

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCounter = document.getElementById("lightbox-counter");

const closeLightboxButton = document.getElementById("close-lightbox");
const previousButton = document.getElementById("lightbox-previous");
const nextButton = document.getElementById("lightbox-next");

let currentPhotoIndex = 0;


function showPhoto(index) {

    currentPhotoIndex = (index + photos.length) % photos.length;

    lightboxImage.src = photos[currentPhotoIndex];

    lightboxCounter.textContent =
        `${currentPhotoIndex + 1} / ${photos.length}`;

}


function openLightbox(index) {

    showPhoto(index);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


function closeLightbox() {

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


// Gallery photographs

document.querySelectorAll("[data-photo]").forEach((photo) => {

    photo.addEventListener("click", () => {

        const index = Number(photo.dataset.photo);

        if (index >= 0 && index < photos.length) {
            openLightbox(index);
        }

    });

});


// Large photographs

const featuredImages = [
    { selector: ".hero-image", index: 0 },
    { selector: ".story-photo img", index: 1 },
    { selector: ".feature-image", index: 2 },
    { selector: ".closing-image", index: 0 }
];

featuredImages.forEach((item) => {

    const image = document.querySelector(item.selector);

    if (!image) return;

    image.style.cursor = "zoom-in";

    image.addEventListener("click", () => {
        openLightbox(item.index);
    });

});


// Previous and next photographs

previousButton.addEventListener("click", () => {
    showPhoto(currentPhotoIndex - 1);
});

nextButton.addEventListener("click", () => {
    showPhoto(currentPhotoIndex + 1);
});

closeLightboxButton.addEventListener("click", closeLightbox);


lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowLeft") {
        showPhoto(currentPhotoIndex - 1);
    }

    if (event.key === "ArrowRight") {
        showPhoto(currentPhotoIndex + 1);
    }

});


// ==========================================
// 3. WHATSAPP RSVP
// ==========================================

// Confirm this number is correct before publishing.

const whatsappNumber = "27826218654";

const rsvpMessage =
    "Hello! I would like to confirm my attendance for " +
    "Eizabeth Mabu Hlokwe's Confirmation Celebration " +
    "on Sunday, 13 December 2026.";

const rsvpButton = document.getElementById("rsvp-button");

rsvpButton.href =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(rsvpMessage)}`;
