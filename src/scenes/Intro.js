import gsap from "gsap";
import { playCharacterScene } from "./Characters.js";

export function renderIntro(app) {
  app.innerHTML = `
    <section class="intro-scene">

      <div class="ambient-glow"></div>

      <div class="floating-hearts"></div>

      <div class="intro-content">

        <span class="eyebrow">SENİN İÇİN HAZIRLANDI</span>

        <h1>
          Küçük bir dünya,<br />
          <span>sadece ikimiz için.</span>
        </h1>

        <p class="intro-description">
          Sana anlatmak istediğim küçük bir hikâyem var.
        </p>

        <button class="start-button" id="startButton">
          <span>BAŞLAYALIM</span>
          <span class="button-heart">♥</span>
        </button>

        <div class="bottom-caption">
          MADE WITH LOVE
        </div>

      </div>

    </section>
  `;

  createHearts();

  gsap.from(".intro-content > *", {
    opacity: 0,
    y: 25,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
  });

  gsap.to(".intro-content", {
    y: -5,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  document.querySelector("#startButton").addEventListener("click", () => {
  startButton.disabled = true;

  gsap.to(".intro-scene", {
    opacity: 0,
    duration: 0.8,
    onComplete: () => {
      playCharacterScene(app);
    },
  });
  });
}

function createHearts() {
  const container = document.querySelector(".floating-hearts");

  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = i % 3 === 0 ? "♥" : "♡";

    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${7 + Math.random() * 9}s`;
    heart.style.animationDelay = `${Math.random() * 8}s`;
    heart.style.fontSize = `${12 + Math.random() * 18}px`;

    container.appendChild(heart);
  }
}