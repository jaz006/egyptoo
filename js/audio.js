// Shared audio controller (Option A: sessionStorage across full page loads).
// Kept self-contained so it can move into an SPA (Option B) unchanged.
const KEY = { started: "musicStarted", time: "musicTime", muted: "musicMuted" };
const audio = document.getElementById("background-music");
const button = document.getElementById("music-toggle");

export function updateButton() {
  const on = !audio.paused && !audio.muted;
  button.textContent = on ? "♫" : "♪̸";
  button.setAttribute("aria-label", on ? "Mute music" : "Play music");
  button.setAttribute("aria-pressed", String(on));
}

function save() {
  sessionStorage.setItem(KEY.time, String(audio.currentTime));
  sessionStorage.setItem(KEY.muted, String(audio.muted));
}

export async function startMusic() {
  sessionStorage.setItem(KEY.started, "true");
  sessionStorage.setItem(KEY.muted, "false");
  audio.muted = false;
  try { await audio.play(); } catch { console.info("Playback blocked; use the music button."); }
  updateButton();
}

export function initAudio() {
  if (!audio) return;
  audio.volume = 0.5;
  audio.addEventListener("error", () => { button.disabled = true; });
  const restore = async () => {
    const t = Number(sessionStorage.getItem(KEY.time) || 0);
    if (t && t < audio.duration) audio.currentTime = t;
    audio.muted = sessionStorage.getItem(KEY.muted) === "true";
    if (sessionStorage.getItem(KEY.started) === "true") {
      try { await audio.play(); }
      catch { // Browser blocked resume: retry on the first interaction.
        document.addEventListener("pointerdown", () => audio.play().then(updateButton).catch(() => {}), { once: true });
      }
    }
    updateButton();
  };
  if (audio.readyState >= 1) restore(); else audio.addEventListener("loadedmetadata", restore, { once: true });

  button.addEventListener("click", async () => {
    if (sessionStorage.getItem(KEY.started) !== "true") return startMusic();
    if (audio.paused) { audio.muted = false; await audio.play().catch(() => {}); }
    else audio.muted = !audio.muted;
    save(); updateButton();
  });
  setInterval(save, 1000);
  window.addEventListener("pagehide", save);
}
