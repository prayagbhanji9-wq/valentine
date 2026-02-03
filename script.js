const no = document.getElementById("no");
const yes = document.getElementById("yes");
const question = document.getElementById("question");
const love = document.getElementById("love");
const music = document.getElementById("music");
const typeText = document.getElementById("typeText");
const finalLove = document.getElementById("finalLove");
const video = document.getElementById("bgVideo");
const fadeBlack = document.getElementById("fadeBlack");

const introText = "Parthvi… will you be my Valentine? 💖";
let introIndex = 0;

/* ===================== */
/* INTRO TYPING */
/* ===================== */
function typeIntro() {
  if (introIndex < introText.length) {
    typeText.textContent += introText.charAt(introIndex);
    introIndex++;
    setTimeout(typeIntro, 70);
  }
}
typeIntro();

/* ===================== */
/* NO BUTTON ESCAPE */
/* ===================== */
function moveNo() {
  const pad = 20;
  const maxX = window.innerWidth - no.offsetWidth - pad;
  const maxY = window.innerHeight - no.offsetHeight - pad;

  no.style.left = Math.random() * maxX + "px";
  no.style.top = Math.random() * maxY + "px";
}

no.addEventListener("mouseenter", moveNo);
no.addEventListener("touchstart", moveNo);

/* ===================== */
/* YES CLICK */
/* ===================== */
yes.addEventListener("click", () => {
  question.classList.add("hidden");
  no.style.display = "none";

  love.classList.remove("hidden");

  music.volume = 1;
  music.currentTime = 0;
  music.play();

  startHandwriting();

  // FINAL SEQUENCE AFTER 90 SECONDS
  setTimeout(startEnding, 90000);
});

/* ===================== */
/* HANDWRITING */
/* ===================== */
function startHandwriting() {
  const lines = document.querySelectorAll(".handwritten p");
  let lineIndex = 0;

  function writeLine(line) {
    const text = line.textContent;
    line.textContent = "";
    line.style.opacity = 1;

    let i = 0;
    const interval = setInterval(() => {
      line.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        lineIndex++;
        if (lineIndex < lines.length) {
          setTimeout(() => writeLine(lines[lineIndex]), 400);
        }
      }
    }, 35);
  }

  if (lines.length) writeLine(lines[0]);
}

/* ===================== */
/* FINAL ENDING */
/* ===================== */
function startEnding() {
  // Fade screen to black
  fadeBlack.classList.add("show");

  // Fade music out smoothly
  fadeOutMusic();

  // Fade letter out
  const letter = document.querySelector(".letter");
  if (letter) {
    letter.style.opacity = "0";
  }

  // Stop video AFTER fade starts
  setTimeout(() => {
    if (video) {
      video.pause();
      video.style.display = "none";
    }
  }, 3000);

  // Show final message AFTER fade
  setTimeout(() => {
    if (finalLove) finalLove.classList.remove("hidden");
  }, 4000);
}

/* ===================== */
/* AUDIO FADE OUT */
/* ===================== */
function fadeOutMusic() {
  const fadeInterval = setInterval(() => {
    if (music.volume > 0.05) {
      music.volume -= 0.05;
    } else {
      music.volume = 0;
      music.pause();
      clearInterval(fadeInterval);
    }
  }, 200);
}