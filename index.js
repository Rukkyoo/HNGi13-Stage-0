document.addEventListener("DOMContentLoaded", function () {
  const timeEl = document.querySelector(".user-time");

  function updateTime() {
    if (!timeEl) return;
    const now = new Date();
    const timestamp = now.getTime();
    timeEl.textContent = timestamp;
  }

  updateTime();
  setInterval(updateTime, 1000);   
});