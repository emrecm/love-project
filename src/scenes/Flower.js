
import gsap from "gsap";
import { createSceneBackground } from "./SceneBackground.js";
import { toggleMusic } from "../utils/Music.js";
export function playFlowerScene(app) {
  app.innerHTML = `
    <section class="flower-scene">

      <div class="flower-message">
        Senin için...
      </div>

      <div class="final-message">
        <p>
          İnsan ancak yüreğiyle baktığı zaman doğruyu görebilir.
          Asıl görülmesi gerekeni gözler göremez.
        </p>
        <button class="music-button">
          ♫ Müziği Kapat
        </button>
        <button class="replay-button">
          Hikâyeyi Yeniden İzle ♥
        </button>
      </div>

      <div class="flower-container">
        <img
          class="lily"
          src="/assets/flowers/lily/lily-01.png"
          alt="Senin için bir lilyum"
        />
      </div>

      <div class="flower-sparkles"></div>

    </section>
  `;

  const scene = app.querySelector(".flower-scene");

  createSceneBackground(scene);

  const lily = scene.querySelector(".lily");

  const frames = Array.from(
    { length: 12 },
    (_, i) =>
      `/assets/flowers/lily/lily-${String(i + 1).padStart(2, "0")}.png`
  );

  let currentFrame = 0;

  gsap.from(scene.querySelector(".flower-message"), {
    opacity: 0,
    y: 20,
    duration: 1.5,
    ease: "power.out",
  });

  gsap.from(scene.querySelector(".flower-container"), {
    opacity: 0,
    scale: 0.5,
    duration: 1.5,
    ease: "back.out(1.7)",
    delay: 0.5,
  });

  const animation = setInterval(() => {
    if (currentFrame < frames.length - 1) {
      currentFrame++;
      lily.src = frames[currentFrame];
    } else {
      clearInterval(animation);

      gsap.to(scene.querySelector(".final-message"), {
        opacity: 1,
        y: 0,
        duration: 2,
        delay: 0.5,
        ease: "power2.out",
      });

      gsap.from(scene.querySelector(".replay-button"), {
        opacity: 0,
        y: 15,
        duration: 1,
        delay: 1.5,
      });
    }
  }, 250);
const musicButton = scene.querySelector(".music-button");

musicButton.addEventListener("click", () => {
  toggleMusic(musicButton);
});
  gsap.to(scene.querySelector(".flower-container"), {
    y: -10,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  scene.querySelector(".replay-button").addEventListener("click", () => {
    window.location.reload();
  });

  createSparkles(scene);
}

function createSparkles(scene) {
  const container = scene.querySelector(".flower-sparkles");

  for (let i = 0; i < 18; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.textContent = "✦";

    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;

    container.appendChild(sparkle);

    gsap.to(sparkle, {
      opacity: Math.random() * 0.8 + 0.2,
      scale: Math.random() * 1.5 + 0.5,
      duration: 1 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      delay: Math.random() * 2,
    });
  }
}
