
import gsap from "gsap";

export function createSceneBackground(scene) {
  const background = document.createElement("div");

  background.className = "scene-background";

  background.innerHTML = `
    <img
      class="background-sky"
      src="/assets/backgrounds/sky.png"
      alt=""
    />

    <img
      class="background-mountains"
      src="/assets/backgrounds/mountains.png"
      alt=""
    />

    <img
      class="background-clouds"
      src="/assets/backgrounds/clouds.png"
      alt=""
    />

    <img
      class="background-ground"
      src="/assets/backgrounds/ground.png"
      alt=""
    />

    <div class="background-stars"></div>
  `;

  // Mevcut sahne elemanlarını silmeden arka planı ekle.
  scene.prepend(background);

  animateBackground(background);
}

function animateBackground(background) {
  const clouds = background.querySelector(".background-clouds");

  gsap.to(clouds, {
    x: 35,
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  createStars(background);
}

function createStars(background) {
  const container = background.querySelector(".background-stars");

  for (let i = 0; i < 35; i++) {
    const star = document.createElement("span");

    star.className = "background-star";
    star.textContent = "✦";

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 65}%`;

    container.appendChild(star);

    gsap.to(star, {
      opacity: Math.random() * 0.7 + 0.2,
      duration: 1 + Math.random() * 2,
      repeat: -1,
      yoyo: true
    });
  }
}
