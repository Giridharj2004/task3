const images = [
  "https://picsum.photos/id/1015/800/500",
  "https://picsum.photos/id/1025/800/500",
  "https://picsum.photos/id/1035/800/500",
  "https://picsum.photos/id/1045/800/500",
  "https://picsum.photos/id/1055/800/500",
  "https://picsum.photos/id/1065/800/500"
];

const carouselTrack = document.getElementById("carouselTrack");
const thumbnailNav = document.getElementById("thumbnailNav");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const autoplayBtn = document.getElementById("autoplayBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const currentImage = document.getElementById("currentImage");
const totalImages = document.getElementById("totalImages");

let index = 0;
let autoplayInterval;
totalImages.textContent = images.length;

// Populate carousel
images.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  carouselTrack.appendChild(img);

  const thumb = document.createElement("img");
  thumb.src = src;
  thumb.addEventListener("click", () => goToImage(images.indexOf(src)));
  thumbnailNav.appendChild(thumb);
});

// Update view
function updateCarousel() {
  carouselTrack.style.transform = `translateX(-${index * 100}%)`;
  currentImage.textContent = index + 1;

  document.querySelectorAll(".thumbnail-nav img").forEach((t, i) => {
    t.classList.toggle("active", i === index);
  });
}

function goToImage(i) { index = i; updateCarousel(); }
function nextImage() { index = (index + 1) % images.length; updateCarousel(); }
function prevImage() { index = (index - 1 + images.length) % images.length; updateCarousel(); }

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

// Autoplay
autoplayBtn.addEventListener("click", () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval);
    autoplayInterval = null;
    autoplayBtn.innerHTML = `<i class="fas fa-play"></i> Auto Play`;
  } else {
    autoplayInterval = setInterval(nextImage, 3000);
    autoplayBtn.innerHTML = `<i class="fas fa-pause"></i> Stop`;
  }
});

// Fullscreen
fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

// Shuffle
shuffleBtn.addEventListener("click", () => {
  images.sort(() => Math.random() - 0.5);
  carouselTrack.innerHTML = "";
  thumbnailNav.innerHTML = "";
  images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    carouselTrack.appendChild(img);

    const thumb = document.createElement("img");
    thumb.src = src;
    thumb.addEventListener("click", () => goToImage(images.indexOf(src)));
    thumbnailNav.appendChild(thumb);
  });
  index = 0;
  updateCarousel();
});

// Keyboard navigation
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
  if (e.key === " ") nextImage();
});

// Explore button scroll
document.getElementById("exploreBtn").addEventListener("click", () => {
  document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
});

// Init
updateCarousel();
