function pad2(n) {
  return String(n).padStart(2, "0");
}

function startCountdown(root) {
  const iso = root.getAttribute("data-countdown");
  if (!iso) return;

  const target = new Date(iso);
  const els = {
    days: root.querySelector('[data-unit="days"]'),
    hours: root.querySelector('[data-unit="hours"]'),
    minutes: root.querySelector('[data-unit="minutes"]'),
    seconds: root.querySelector('[data-unit="seconds"]'),
  };

  function tick() {
    const now = new Date();
    let diff = target.getTime() - now.getTime();
    if (!Number.isFinite(diff)) return;
    if (diff < 0) diff = 0;

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (els.days) els.days.textContent = String(days);
    if (els.hours) els.hours.textContent = pad2(hours);
    if (els.minutes) els.minutes.textContent = pad2(minutes);
    if (els.seconds) els.seconds.textContent = pad2(seconds);
  }

  tick();
  window.setInterval(tick, 250);
}

document.addEventListener("DOMContentLoaded", () => {
  const countdown = document.querySelector(".timegrid");
  if (countdown) startCountdown(countdown);
});

