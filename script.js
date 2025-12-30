/******** SETTINGS ********/
const PASSWORD = "11@00_sh"; // 🔐 CHANGE THIS

/******** ELEMENTS ********/
const dateElement = document.getElementById("date");
const savedEntries = document.getElementById("savedEntries");
const music = document.getElementById("lofiMusic");

let isPlaying = false;

/******** DATE ********/
dateElement.innerText = new Date().toDateString();

/******** LOGIN ********/
function checkPassword() {
  const input = document.getElementById("password").value;

  if (input === PASSWORD) {
    document.getElementById("login").style.display = "none";
    document.getElementById("diary").style.display = "block";
    loadEntries();
  } else {
    document.getElementById("error").innerText = "Wrong password 💔";
  }
}

/******** SAVE ENTRY ********/
function saveEntry() {
  const text = document.getElementById("entry").value;
  const category = document.getElementById("category").value;

  if (text.trim() === "") return;

  const entry = {
    date: new Date().toLocaleString(),
    category,
    text
  };

  const entries = JSON.parse(localStorage.getItem("diaryEntries")) || [];
  entries.unshift(entry);
  localStorage.setItem("diaryEntries", JSON.stringify(entries));

  document.getElementById("entry").value = "";
  loadEntries();
}

/******** LOAD ********/
function loadEntries() {
  savedEntries.innerHTML = "";
  const entries = JSON.parse(localStorage.getItem("diaryEntries")) || [];

  entries.forEach(e => {
    const div = document.createElement("div");
    div.innerHTML = `
      <b>${e.category}</b><br>
      <small>${e.date}</small><br>
      ${e.text}
      <hr>
    `;
    savedEntries.appendChild(div);
  });
}

/******** MUSIC ********/
function toggleMusic() {
  if (!isPlaying) {
    music.play();
    isPlaying = true;
    document.querySelector(".music-btn").innerText = "⏸ Pause Music";
  } else {
    music.pause();
    isPlaying = false;
    document.querySelector(".music-btn").innerText = "🎵 Play Music";
  }
}

/******** DARK MODE ********/
function toggleDark() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("darkMode", "on");
    document.querySelector(".dark-btn").innerText = "☀️ Light Mode";
  } else {
    localStorage.setItem("darkMode", "off");
    document.querySelector(".dark-btn").innerText = "🌙 Dark Mode";
  }
}

// LOAD DARK MODE
if (localStorage.getItem("darkMode") === "on") {
  document.body.classList.add("dark");
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".dark-btn").innerText = "☀️ Light Mode";
  });
}
