document.addEventListener("DOMContentLoaded", () => {

  const ctaBtn = document.querySelector(".cta-btn");

  ctaBtn.addEventListener("click", () => {
    document.querySelector("#features")
      .scrollIntoView({ behavior: "smooth" });
  });

});

const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {
    
    // Close all other FAQs
    questions.forEach((item) => {
      if (item !== question) {
        item.classList.remove("active");
        item.nextElementSibling.style.maxHeight = null;
      }
    });

    // Toggle current FAQ
    question.classList.toggle("active");
    const answer = question.nextElementSibling;

    if (question.classList.contains("active")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }
  });
});

//slider
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const indicatorContainer = document.querySelector(".indicators");

let index = 0;
let interval;

// Create dots dynamically
slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.dataset.index = i;
  indicatorContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[i].classList.add("active");
  dots[i].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

// Auto Slide
function startAutoSlide() {
  interval = setInterval(nextSlide, 3000);
}

function stopAutoSlide() {
  clearInterval(interval);
}

// Button events
nextBtn.addEventListener("click", () => {
  nextSlide();
  stopAutoSlide();
  startAutoSlide();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  stopAutoSlide();
  startAutoSlide();
});

// Dot click events
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    index = Number(dot.dataset.index);
    showSlide(index);
    stopAutoSlide();
    startAutoSlide();
  });
});

// Pause on hover
document.querySelector(".slider").addEventListener("mouseenter", stopAutoSlide);
document.querySelector(".slider").addEventListener("mouseleave", startAutoSlide);

// Start slider
startAutoSlide();

const toggleBtn = document.querySelector("#themeToggle");

// 1. Load saved theme on page load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
  // toggleBtn.textContent = "☀️"; // sun icon
}

// 2. Toggle theme on button click
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  // If dark mode active → change icon + save in localStorage
  if (document.body.classList.contains("dark-theme")) {
    // toggleBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } 
  else {
    // toggleBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

