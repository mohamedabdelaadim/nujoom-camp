import "@fontsource/fraunces/latin-300.css";
import "@fontsource/fraunces/latin-400.css";
import "@fontsource/urbanist/latin-400.css";
import "@fontsource/urbanist/latin-700.css";
import "@fontsource/rakkas/arabic-400.css";
import "@fontsource/mada/arabic-400.css";
import "@fontsource/mada/arabic-700.css";
import "./base.css";
import "./style.css";
import { boot, gsap, reduced, lang, onLang } from "./core.js";

boot();

// Signature: sunset scrub. Scroll runs one evening, 16:30 to 22:00, across four real photos.
if (!reduced) {
  const hero = document.querySelector(".dusk"), clock = hero.querySelector(".clock"), fill = hero.querySelector(".rail i");
  const scenes = hero.querySelectorAll(".scene");
  hero.classList.add("live");
  const STOPS = [990, 1065, 1170, 1320]; // minutes past midnight, one per scene
  let at = 0;
  const show = () => {
    const x = at * (STOPS.length - 1), i = Math.min(Math.floor(x), STOPS.length - 2);
    const m = Math.round((STOPS[i] + (STOPS[i + 1] - STOPS[i]) * (x - i)) / 5) * 5;
    const two = new Intl.NumberFormat(lang() === "ar" ? "ar-EG" : "en-GB", { minimumIntegerDigits: 2 });
    clock.textContent = `${two.format(Math.floor(m / 60))}:${two.format(m % 60)}`;
    fill.style.transform = `scaleY(${at})`;
  };
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: hero, start: "top top", end: "+=340%", pin: true, scrub: 0.7 },
    onUpdate: () => { at = Math.min(tl.time() / 3, 1); show(); },
  });
  scenes.forEach((scene, i) => {
    const pic = scene.querySelector("img"), words = scene.querySelector("figcaption");
    tl.fromTo(pic, { scale: 1.16 }, { scale: 1.02, duration: i === scenes.length - 1 ? 0.6 : 1.4 }, Math.max(0, i - 0.4));
    if (i) {
      tl.fromTo(scene, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, i - 0.45);
      tl.fromTo(words, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, i - 0.05);
    }
    if (i < scenes.length - 1) tl.to(words, { autoAlpha: 0, y: -30, duration: 0.25 }, i + 0.6);
  });
  tl.to(hero.querySelector(".intro"), { autoAlpha: 0, y: -40, duration: 0.35 }, 0.25);
  onLang(show);
}
