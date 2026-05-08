// Function to handle scroll reveal animations
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Check visibility on load and scroll
window.addEventListener("load", reveal);
window.addEventListener("scroll", reveal);


// Carousel Logic
const track = document.querySelector('.carousel-track');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

nextBtn.addEventListener('click', () => {
    const cardWidth = track.querySelector('.project-card').offsetWidth;
    const gap = 40; // Updated gap to match new CSS (2.5rem)
    track.scrollBy({ left: cardWidth + gap, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    const cardWidth = track.querySelector('.project-card').offsetWidth;
    const gap = 40;
    track.scrollBy({ left: -(cardWidth + gap), behavior: 'smooth' });
});