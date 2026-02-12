let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
    slides.forEach(slide => slide.style.display = "none");
    slides[index].style.display = "block";
}

function changeSlide(direction) {
    slideIndex += direction;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }

    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    showSlide(slideIndex);
}

// Auto Slide every 4 seconds
setInterval(() => {
    changeSlide(1);
}, 4000);
document.getElementById("bookBtn").addEventListener("click", function (e) {
  e.preventDefault(); 
  alert("✅ Booking Successful!");
});