const hamburger = document.querySelector(".hamburger img");
const navMenu = document.querySelector(".navMenu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  if (navMenu.classList.contains("active")) {
    hamburger.src = "./images/icon-close.svg";
  } else {
    hamburger.src = "./images/icon-hamburger.svg";
  }
});


const slides = [
  {
    image: "./images/desktop-image-hero-1.jpg",
    title: "Discover innovative ways to decorate",
    text: "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love."
  },
  {
    image: "./images/desktop-image-hero-2.jpg",
    title: "We are available all across the globe",
    text: "With stores all over the world, it's easy for you to find furniture for your home or business. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today."
  },
  {
    image: "./images/desktop-image-hero-3.jpg",
    title: "Manufactured with the best materials",
    text: "Our modern furniture store provides a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office."
  }
];

let currentSlide = 0;

const heroImage = document.querySelector(".hero-image img");
const introTitle = document.querySelector(".intro h1");
const introText = document.querySelector(".intro p");

const prevBtn = document.querySelector(".buttons button:first-child");
const nextBtn = document.querySelector(".buttons button:last-child");

function showSlide(index) {
  const slide = slides[index];
  heroImage.src = slide.image;
  introTitle.textContent = slide.title;
  introText.textContent = slide.text;
}

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});
