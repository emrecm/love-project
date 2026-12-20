
import "./styles/main.css";
import { renderIntro } from "./scenes/Intro.js";
import { startMusic } from "./utils/Music.js";

const app = document.querySelector("#app");

startMusic();
renderIntro(app);
