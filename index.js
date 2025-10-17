// Toggle bio expansion and update aria-expanded
document.addEventListener("DOMContentLoaded", function () {
  const timeEl = document.querySelector(".user-time");

  // Live local time
  function updateTime() {
    if (!timeEl) return;
    const now = new Date();
    const opts = {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    const date = now.toLocaleDateString(undefined, opts);
    const time = now.toLocaleTimeString();
    timeEl.textContent = `It's ${date} and the time is  ${time}`;
  }

  updateTime();
  setInterval(updateTime, 1000);
});
