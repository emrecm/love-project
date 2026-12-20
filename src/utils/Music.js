
let music;

export function startMusic() {
  if (!music) {
    music = new Audio("/assets/audio/background.mp3");
    music.loop = true;
    music.volume = 0.35;
  }

  if (music.paused) {
    music.play().catch(() => {
      console.log("Müzik için kullanıcı etkileşimi bekleniyor.");
    });
  }
}

export function toggleMusic(button) {
  if (!music) return;

  if (music.paused) {
    music.play();
    button.textContent = "♫ Müziği Kapat";
  } else {
    music.pause();
    button.textContent = "♫ Müziği Aç";
  }
}
