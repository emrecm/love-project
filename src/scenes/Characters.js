import gsap from "gsap";
import { playFlowerScene } from "./Flower.js";
import { createSceneBackground } from "./SceneBackground.js";
export function playCharacterScene(app) {
  app.innerHTML = `
    <section class="character-scene">
      <div class="scene-title">
        Küçük bir masal başlıyor...
      </div>

      <img class="prince" src="/assets/characters/prince/run/run-01.png" alt="Küçük Prens" />

      <img class="fox" src="/assets/characters/fox/run/run-01.png" alt="Tilki" />
    </section>
  `;
    createSceneBackground(
        document.querySelector(".character-scene")
    );
  const frames = {
    prince: Array.from({ length: 5 }, (_, i) =>
      `/assets/characters/prince/run/run-0${i + 1}.png`
    ),
    fox: Array.from({ length: 4 }, (_, i) =>
      `/assets/characters/fox/run/run-0${i + 1}.png`
    ),
  };

  const prince = document.querySelector(".prince");
  const fox = document.querySelector(".fox");

  let princeFrame = 0;
  let foxFrame = 0;

  const princeAnimation = setInterval(() => {
    princeFrame = (princeFrame + 1) % frames.prince.length;
    prince.src = frames.prince[princeFrame];
  }, 110);

  const foxAnimation = setInterval(() => {
    foxFrame = (foxFrame + 1) % frames.fox.length;
    fox.src = frames.fox[foxFrame];
  }, 110);

const timeline = gsap.timeline({
  onComplete: () => {
    clearInterval(princeAnimation);
    clearInterval(foxAnimation);

    playFlowerScene(app);
  },
});

  timeline
    .fromTo(prince,
      { x: -180 },
      { x: () => window.innerWidth + 180, duration: 4, ease: "none" }
    )
    .fromTo(fox,
      { x: -180 },
      { x: () => window.innerWidth + 180, duration: 3.5, ease: "none" },
      "-=3.5"
    );
}