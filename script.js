
/* =========================================
   ALWAYS START FROM TOP AFTER REFRESH
========================================= */

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function goToTop() {
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
}

// Run when page loads
window.addEventListener("load", goToTop);

// Also handle browser refresh / back-forward cache
window.addEventListener("pageshow", goToTop);


/* =========================================
   WELCOME SCREEN
========================================= */

const welcome = document.getElementById("welcome");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  // Make sure the main page starts at the top
  goToTop();

  welcome.classList.add("hide");
});


/* =========================================
   SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


/* =========================================
   GALLERY IMAGE PREVIEW
========================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery img").forEach(photo => {
  photo.addEventListener("click", () => {
    lightboxImage.src = photo.src;
    lightbox.classList.add("show");
  });
});

// Close lightbox button
document.getElementById("closeLightbox").addEventListener("click", () => {
  lightbox.classList.remove("show");
});

// Close lightbox by clicking outside the image
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    lightbox.classList.remove("show");
  }
});

// Close lightbox with Escape key
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    lightbox.classList.remove("show");
  }
});


/* =========================================
   BIRTHDAY SURPRISE
========================================= */

document.getElementById("wishBtn").addEventListener("click", () => {

  document.getElementById("wishMessage").textContent =
    "May all your dreams come true! I love you! ❤️";

  // Create falling hearts and sparkles
  for (let i = 0; i < 35; i++) {

    const heart = document.createElement("span");

    heart.textContent = ["♥", "♡", "✨"][
      Math.floor(Math.random() * 3)
    ];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-30px";
    heart.style.zIndex = "150";
    heart.style.color = "#e9a2ad";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    const duration = 2000 + Math.random() * 2000;

    heart.animate(
      [
        {
          transform: "translateY(0) rotate(0deg)",
          opacity: 1
        },
        {
          transform: `translateY(${window.innerHeight + 60}px) rotate(360deg)`,
          opacity: 0
        }
      ],
      {
        duration: duration,
        easing: "ease-in"
      }
    );

    setTimeout(() => {
      heart.remove();
    }, duration);
  }
});
