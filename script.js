const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const heart = document.getElementById("heart");
const nextBtn = document.getElementById("nextBtn");
const heartsContainer = document.getElementById("hearts-container");

// Show first page
page1.style.display = "flex";

// Click heart → show second page
heart.addEventListener("click", () => {
  page1.style.display = "none";
  page2.style.display = "flex";
  createFloatingHearts();
});

// Next surprise button → show third page
nextBtn.addEventListener("click", () => {
  page2.style.display = "none";
  page3.style.display = "flex";
});

// Floating hearts function
function createFloatingHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.className = "heart-float";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.animationDuration = 3 + Math.random() * 3 + "s";
    heart.innerText = "💖";
    heartsContainer.appendChild(heart);
    setTimeout(() => {
      heartsContainer.removeChild(heart);
    }, 6000);
  }
}