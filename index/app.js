// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});


// ===============================
// Slideshow Logic
// ===============================

let slideIndex = 0;
const slides = document.querySelectorAll('.mySlides');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {

  slides.forEach((slide, i) => {

    if (i === index) {
      slide.classList.remove('hidden');
    } else {
      slide.classList.add('hidden');
    }

    dots[i].classList.toggle('bg-gray-800', i === index);
    dots[i].classList.toggle('bg-gray-400', i !== index);

  });

  slideIndex = index;
}

function nextSlide() {
  let nextIndex = (slideIndex + 1) % slides.length;
  showSlide(nextIndex);
}

showSlide(0);
setInterval(nextSlide, 4000);

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
  });
});

