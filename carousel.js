let currentSlide = 0;
const slides = document.querySelector(".carousel-slide");
const totalSlides = slides.children.length;
const dots = document.querySelectorAll(".dot");

function updateSlidePosition() {
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlidePosition();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateSlidePosition();
}

function goToSlide(index) {
  currentSlide = index;
  updateSlidePosition();
}

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Initialize
updateSlidePosition();
