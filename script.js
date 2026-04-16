const experience = document.querySelector(".experience");
const prompt = document.getElementById("prompt");
const status = document.getElementById("status");
const line1 = document.getElementById("messageLine1");
const line2 = document.getElementById("messageLine2");
const bgm = document.getElementById("bgm");

const lines = [
  "có một người đáng iu",
  "đang đọc dòng chữ này ❤️"
];

let started = false;
let writing = false;
let currentRun = 0;

function clearText() {
  line1.innerHTML = "";
  line2.innerHTML = "";
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function typeLine(element, text, runId) {
  element.innerHTML = "";

  for (let i = 0; i < text.length; i += 1) {
    if (runId !== currentRun) {
      return;
    }

    const char = text[i];
    const span = document.createElement("span");
    span.className = char === " " ? "char space" : "char";
    span.textContent = char === " " ? "\u00A0" : char;
    span.style.setProperty("--char-index", String(i));
    span.style.setProperty("--char-delay", String((i % 7) + 1));
    span.style.setProperty("--char-speed", String((i % 5) + 1));
    span.style.setProperty("--char-tilt", String((i % 6) + 1));
    span.style.setProperty("--char-rise", String((i % 5) + 1));
    element.appendChild(span);

    const delay = char === " " ? 42 : 76;
    await wait(delay);
  }
}

async function writeMessage() {
  const runId = ++currentRun;
  writing = true;
  experience.classList.remove("is-written");
  clearText();
  await typeLine(line1, lines[0], runId);
  await wait(180);
  await typeLine(line2, lines[1], runId);

  if (runId === currentRun) {
    experience.classList.add("is-written");
    writing = false;
    prompt.textContent = "Thanh yêu Châu nhiều nhiều nhiều nhiều nhiều";
  }
}

async function startAudio() {
  if (!bgm) {
    return;
  }

  try {
    await bgm.play();
    status.textContent = "❤️";
  } catch (error) {
    status.textContent = "chưa phát được nhạc. Hãy thêm file song.mp3 vào cùng thư mục";
  }
}

experience?.addEventListener("click", () => {
  if (!started) {
    started = true;
    experience.classList.add("is-started");
    startAudio();
  }

  if (writing) {
    return;
  }

  writeMessage();
});
